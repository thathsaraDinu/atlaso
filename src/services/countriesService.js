import axios from "axios";

// New REST Countries API v5 endpoint with authentication
// Use direct API URL since the new API requires bearer token authentication
const API_BASE_URL = "https://api.restcountries.com";
const API_KEY = import.meta.env.VITE_REST_COUNTRIES_API_KEY;

// Transform v5 API response to v3-compatible format
const transformV5ToV3 = (country) => {
  if (!country) return null;
  
  return {
    name: {
      common: country.names?.common || "",
      official: country.names?.official || ""
    },
    flags: {
      svg: country.flag?.url_svg || "",
      png: country.flag?.url_png || "",
      alt: country.flag?.description || ""
    },
    cca2: country.codes?.alpha_2 || "",
    cca3: country.codes?.alpha_3 || "",
    region: country.region || "",
    subregion: country.subregion || "",
    population: country.population || 0,
    capital: country.capitals?.map(c => c.name) || [],
    area: country.area?.kilometers || 0,
    languages: country.languages?.reduce((acc, lang) => {
      acc[lang.iso639_1 || lang.iso639_2b || lang.name] = lang.name;
      return acc;
    }, {}) || {},
    currencies: country.currencies?.reduce((acc, curr) => {
      acc[curr.code] = {
        name: curr.name,
        symbol: curr.symbol
      };
      return acc;
    }, {}) || {},
    maps: {
      googleMaps: country.links?.google_maps || "",
      openStreetMaps: country.links?.open_street_maps || ""
    }
  };
};

// Best 10 fields for optimal API response (API limit)
const DEFAULT_FIELDS = [
  "name",       // Country names (common, official)
  "flags",      // Flag images (PNG, SVG)
  "cca2",       // 2-letter country code (for emoji flags)
  "region",     // Geographic region
  "population", // Population count
  "capital",    // Capital city
  "area",       // Area in km²
  "languages",  // Spoken languages
  "currencies", // Currency information
  "maps",       // Google Maps & OpenStreetMap links
];

// Configuration for our Axios requests with bearer token
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${API_KEY}`,
  },
});

// Helper function to handle errors consistently
const handleApiError = (error) => {
  const errorMessage =
    error.response?.data?.message ||
    error.message ||
    "An unknown error occurred";
  console.error("API Error:", errorMessage);
  return Promise.reject(errorMessage);
};

// Service methods for country data
const CountriesService = {
  /**
   * Get all countries with optional field filtering
   * @param {Array} fields - Optional array of fields to include in response
   * @returns {Promise} - Promise with countries data
   */
  getAllCountries: async (fields = DEFAULT_FIELDS) => {
    try {
      const fieldsParam =
        fields.length > 0 ? `&fields=${fields.join(",")}` : "";
      const response = await api.get(`/countries/v5?q=all${fieldsParam}`);
      // Handle v5 API response structure: { data: { objects: [...], meta: {...} } }
      const countries = response.data.data?.objects || response.data.data || response.data || [];
      // Transform v5 format to v3-compatible format
      return countries.map(transformV5ToV3).filter(Boolean);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Search countries by name
   * @param {string} name - Country name to search for
   * @param {boolean} fullText - Whether to match full name exactly
   * @param {Array} fields - Optional array of fields to include in response
   * @returns {Promise} - Promise with matching countries
   */
  getCountriesByName: async (
    name,
    fullText = false,
    fields = DEFAULT_FIELDS
  ) => {
    try {
      if (!name) throw new Error("Country name is required");

      const fieldsParam =
        fields.length > 0 ? `&fields=${fields.join(",")}` : "";
      const response = await api.get(`/countries/v5?q=${encodeURIComponent(name)}${fieldsParam}`);
      const countries = response.data.data?.objects || response.data.data || response.data || [];
      return countries.map(transformV5ToV3).filter(Boolean);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Get countries by region
   * @param {string} region - Region to filter by (e.g., 'europe', 'asia')
   * @param {Array} fields - Optional array of fields to include in response
   * @returns {Promise} - Promise with countries in the region
   */
  getCountriesByRegion: async (region, fields = DEFAULT_FIELDS) => {
    try {
      if (!region) throw new Error("Region is required");

      const fieldsParam =
        fields.length > 0 ? `&fields=${fields.join(",")}` : "";
      const response = await api.get(`/countries/v5?q=region:${encodeURIComponent(region)}${fieldsParam}`);
      const countries = response.data.data?.objects || response.data.data || response.data || [];
      return countries.map(transformV5ToV3).filter(Boolean);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Get countries by currency
   * @param {string} currency - Currency code (e.g., 'USD', 'EUR')
   * @param {Array} fields - Optional array of fields to include in response
   * @returns {Promise} - Promise with countries using the currency
   * */
  getCountriesByCurrency: async (currency, fields = DEFAULT_FIELDS) => {
    try {
      if (!currency) throw new Error("Currency is required");

      const fieldsParam =
        fields.length > 0 ? `&fields=${fields.join(",")}` : "";
      const response = await api.get(`/countries/v5?q=currency:${encodeURIComponent(currency)}${fieldsParam}`);
      const countries = response.data.data?.objects || response.data.data || response.data || [];
      return countries.map(transformV5ToV3).filter(Boolean);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Get country details by country code
   * @param {string} code - Country code (cca2, ccn3, cca3, or cioc)
   * @param {Array} fields - Optional array of fields to include in response
   * @returns {Promise} - Promise with country details
   */
  getCountryByCode: async (code, fields = DEFAULT_FIELDS) => {
    try {
      if (!code) throw new Error("Country code is required");

      const fieldsParam =
        fields.length > 0 ? `&fields=${fields.join(",")}` : "";
      const response = await api.get(`/countries/v5?q=code:${encodeURIComponent(code)}${fieldsParam}`);
      const data = response.data.data?.objects || response.data.data || response.data;
      const countries = Array.isArray(data) ? data : (data ? [data] : []);
      return countries.map(transformV5ToV3).filter(Boolean);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Get countries by multiple country codes
   * @param {Array} codes - Array of country codes
   * @param {Array} fields - Optional array of fields to include in response
   * @returns {Promise} - Promise with countries matching the codes
   */
  getCountriesByCodes: async (codes = [], fields = DEFAULT_FIELDS) => {
    try {
      if (!codes.length)
        throw new Error("At least one country code is required");

      const fieldsParam =
        fields.length > 0 ? `&fields=${fields.join(",")}` : "";
      const response = await api.get(`/countries/v5?q=code:${codes.join(",")}${fieldsParam}`);
      const countries = response.data.data?.objects || response.data.data || response.data || [];
      return countries.map(transformV5ToV3).filter(Boolean);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Get countries by capital city
   * @param {string} capital - Capital city name
   * @param {Array} fields - Optional array of fields to include in response
   * @returns {Promise} - Promise with countries matching the capital
   */
  getCountriesByCapital: async (capital, fields = DEFAULT_FIELDS) => {
    try {
      if (!capital) throw new Error("Capital name is required");

      const fieldsParam =
        fields.length > 0 ? `&fields=${fields.join(",")}` : "";
      const response = await api.get(`/countries/v5?q=capital:${encodeURIComponent(capital)}${fieldsParam}`);
      const countries = response.data.data?.objects || response.data.data || response.data || [];
      return countries.map(transformV5ToV3).filter(Boolean);
    } catch (error) {
      return handleApiError(error);
    }
  },

  /**
   * Get countries by language
   * @param {string} language - Language code or name
   * @param {Array} fields - Optional array of fields to include in response
   * @returns {Promise} - Promise with countries using the language
   */
  getCountriesByLanguage: async (language, fields = DEFAULT_FIELDS) => {
    try {
      if (!language) throw new Error("Language is required");

      const fieldsParam =
        fields.length > 0 ? `&fields=${fields.join(",")}` : "";
      const response = await api.get(`/countries/v5?q=language:${encodeURIComponent(language)}${fieldsParam}`);
      const countries = response.data.data?.objects || response.data.data || response.data || [];
      return countries.map(transformV5ToV3).filter(Boolean);
    } catch (error) {
      return handleApiError(error);
    }
  },
};

export default CountriesService;
