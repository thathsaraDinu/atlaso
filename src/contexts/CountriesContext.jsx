import CountriesService from '@/services/countriesService';
import React, { createContext, useContext, useState, useEffect } from 'react';
import { toast } from 'sonner';

const CountriesContext = createContext(undefined);

export const CountriesProvider = ({ children }) => {
    const [countries, setCountries] = useState([]);
    const [filteredCountries, setFilteredCountries] = useState([]);
    const [selectedCountry, setSelectedCountry] = useState(null);
    const [favoriteCountries, setFavoriteCountries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedRegion, setSelectedRegion] = useState('');

    useEffect(() => {
        const storedFavorites = localStorage.getItem('favoriteCountries');
        if (storedFavorites) {
            try {
                const favoriteCountryCodes = JSON.parse(storedFavorites);
                if (countries.length > 0) {
                    const favorites = countries.filter(country =>
                        favoriteCountryCodes.includes(country.cca3)
                    );
                    setFavoriteCountries(favorites);
                }
            } catch (e) {
                console.error('Error loading favorites:', e);
            }
        }
    }, [countries]);

    const fetchCountries = async () => {
        setLoading(true);
        try {
            const data = await CountriesService.getAllCountries();
            setCountries(data);
            setFilteredCountries(data);
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Failed to fetch countries';
            setError(errorMessage);
            toast.error(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!countries.length) return;

        let filtered = [...countries];

        if (selectedRegion) {
            filtered = filtered.filter(country => country.region === selectedRegion);
        }

        if (searchTerm) {
            const search = searchTerm.toLowerCase();
            filtered = filtered.filter(country =>
                country.name.common.toLowerCase().includes(search) ||
                country.name.official.toLowerCase().includes(search) ||
                (country.capital && country.capital.some(cap => cap.toLowerCase().includes(search)))
            );
        }

        setFilteredCountries(filtered);
    }, [countries, searchTerm, selectedRegion]);

    const selectCountry = country => {
        setSelectedCountry(country);
    };

    const toggleFavorite = country => {
        let updatedFavorites;
        const isFavorite = isCountryFavorite(country.cca3);

        if (isFavorite) {
            updatedFavorites = favoriteCountries.filter(fav => fav.cca3 !== country.cca3);
            toast.success(`Removed ${country.name.common} from favorites`);
        } else {
            updatedFavorites = [...favoriteCountries, country];
            toast.success(`Added ${country.name.common} to favorites`);
        }

        setFavoriteCountries(updatedFavorites);

        const favoriteCodes = updatedFavorites.map(fav => fav.cca3);
        localStorage.setItem('favoriteCountries', JSON.stringify(favoriteCodes));
    };

    const isCountryFavorite = countryCode => {
        return favoriteCountries.some(country => country.cca3 === countryCode);
    };

    const sortCountries = (sortBy, order) => {
        const sorted = [...filteredCountries].sort((a, b) => {
            let comparison = 0;

            switch (sortBy) {
                case 'name':
                    comparison = a.name.common.localeCompare(b.name.common);
                    break;
                case 'population':
                    comparison = a.population - b.population;
                    break;
                case 'area': {
                    const areaA = a.area || 0;
                    const areaB = b.area || 0;
                    comparison = areaA - areaB;
                    break;
                }
            }

            return order === 'asc' ? comparison : -comparison;
        });

        setFilteredCountries(sorted);
    };

    const contextValue = {
        countries,
        filteredCountries,
        selectedCountry,
        favoriteCountries,
        loading,
        error,
        searchTerm,
        selectedRegion,
        fetchCountries,
        setSearchTerm,
        setSelectedRegion,
        selectCountry,
        toggleFavorite,
        isCountryFavorite,
        sortCountries
    };

    return (
        <CountriesContext.Provider value={contextValue}>
            {children}
        </CountriesContext.Provider>
    );
};

export const useCountries = () => {
    const context = useContext(CountriesContext);
    if (context === undefined) {
        throw new Error('useCountries must be used within a CountriesProvider');
    }
    return context;
};
