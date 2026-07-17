import axios from "axios";

// Use relative path for Vercel proxy to avoid CORS issues in production
// Use direct API URL in development
const API_BASE_URL = import.meta.env.PROD 
  ? "/api/countries" 
  : "https://restcountries.com/v3.1";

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

// Configuration for our Axios requests
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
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
        fields.length > 0 ? `?fields=${fields.join(",")}` : "";
      const response = await api.get(`/all${fieldsParam}`);
      return response.data;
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

      let url = `/name/${encodeURIComponent(name)}`;

      // Add query parameters if needed
      const params = [];
      if (fullText) params.push("fullText=true");
      if (fields.length > 0) params.push(`fields=${fields.join(",")}`);

      if (params.length > 0) {
        url += `?${params.join("&")}`;
      }

      const response = await api.get(url);
      return response.data;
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

      let url = `/region/${encodeURIComponent(region)}`;

      if (fields.length > 0) {
        url += `?fields=${fields.join(",")}`;
      }

      const response = await api.get(url);
      return response.data;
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

      let url = `/currency/${encodeURIComponent(currency)}`;

      if (fields.length > 0) {
        url += `?fields=${fields.join(",")}`;
      }

      const response = await api.get(url);
      return response.data;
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

      let url = `/alpha/${encodeURIComponent(code)}`;

      if (fields.length > 0) {
        url += `?fields=${fields.join(",")}`;
      }

      const response = await api.get(url);
      return response.data;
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

      let url = `/alpha?codes=${codes.join(",")}`;

      if (fields.length > 0) {
        url += `&fields=${fields.join(",")}`;
      }

      const response = await api.get(url);
      return response.data;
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

      let url = `/capital/${encodeURIComponent(capital)}`;

      if (fields.length > 0) {
        url += `?fields=${fields.join(",")}`;
      }

      const response = await api.get(url);
      return response.data;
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

      let url = `/lang/${encodeURIComponent(language)}`;

      if (fields.length > 0) {
        url += `?fields=${fields.join(",")}`;
      }

      const response = await api.get(url);
      return response.data;
    } catch (error) {
      return handleApiError(error);
    }
  },
};

export default CountriesService;
