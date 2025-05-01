import { useEffect } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Globe2, Filter } from "lucide-react";
import { motion } from "framer-motion";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CountryCard } from "./CountryCard";
import { RegionFilter } from "./RegionFilter";
import CountriesService from "@/services/countriesService";
import React from "react";
import { useState } from "react";
import { useCallback } from "react";
import { CountryDetailDialog } from "./CountryDetailDialog";

export function CountryList({searchTerm}) {
  const [loading, setLoading] = useState(true);
  const [countries, setCountries] = useState([]);
  const [selectedRegion, setSelectedRegion] = useState("");
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleCountryClick = (country, e) => {
    e.preventDefault(); // Prevent the navigation from CountryCard
    setSelectedCountry(country);
    setDialogOpen(true);
  };

  console.log(countries);

  const fetchCountries = useCallback(async () => {
    try {
      const response = await CountriesService.getAllCountries();
      setCountries(response);
      setLoading(false);
      console.log(response);
    } catch (error) {
      console.error("Error fetching countries:", error);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCountries();
  }, []);

  // handle filtering by region
  useEffect(() => {
    const fetchCountriesByRegion = async () => {
      try {
        setLoading(true);
        const response = await CountriesService.getCountriesByRegion(
          selectedRegion
        );
        setCountries(response);
        setLoading(false);
      } catch (error) {
        setLoading(false);
        console.error("Error fetching countries by region:", error);
      }
    };

    if (selectedRegion) {
      fetchCountriesByRegion();
    } else {
      // If no region is selected, fetch all countries again
      fetchCountries();
    }
  }, [selectedRegion, fetchCountries]);

  // handle sorting
  const handleSort = (value) => {
    const [key, order] = value.split("-");
    const sortedCountries = [...countries].sort((a, b) => {
      if (key === "name") {
        return order === "asc"
          ? a.name.common.localeCompare(b.name.common)
          : b.name.common.localeCompare(a.name.common);
      } else if (key === "population") {
        return order === "asc"
          ? a.population - b.population
          : b.population - a.population;
      } else if (key === "area") {
        return order === "asc" ? a.area - b.area : b.area - a.area;
      }
      return 0;
    });
    setCountries(sortedCountries);
  };

  if (loading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 container mx-auto px-4 gap-4">
        {[...Array(12)].map((_, index) => (
          <div key={index} className="flex flex-col space-y-3">
            <Skeleton className="h-[200px] w-full rounded-md" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        ))}
      </div>
    );
  }

  if (countries?.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center py-16 text-center container mx-auto"
      >
        <Globe2 className="h-16 w-16 text-muted-foreground mb-4" />
        <h2 className="text-2xl font-bold">No countries found</h2>
        <p className="text-muted-foreground mt-2">
          {searchTerm
            ? `No results for "${searchTerm}". Try a different search term.`
            : "Try changing your filters or search criteria."}
        </p>
      </motion.div>
    );
  }

  return (
    <div className="container mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4 ">
        <div className="text-sm text-muted-foreground">
          Showing <span className="font-medium">{countries.length}</span>{" "}
          countries
        </div>
        <div className="flex items-center flex-wrap justify-center gap-4">
          <RegionFilter
            selectedRegion={selectedRegion}
            setSelectedRegion={setSelectedRegion}
          />

          <div className="flex items-center">
            <Filter className="mr-2 h-4 w-4 text-muted-foreground" />
            <Select onValueChange={handleSort}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name-asc">Name (A-Z)</SelectItem>
                <SelectItem value="name-desc">Name (Z-A)</SelectItem>
                <SelectItem value="population-desc">
                  Population (High-Low)
                </SelectItem>
                <SelectItem value="population-asc">
                  Population (Low-High)
                </SelectItem>
                <SelectItem value="area-desc">Area (Large-Small)</SelectItem>
                <SelectItem value="area-asc">Area (Small-Large)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 px-4">
        {countries?.map((country, index) => (
          <button
            key={index}
            onClick={(e) => handleCountryClick(country, e)}
            className="cursor-pointer"
          >
            <CountryCard key={country.cca3} country={country} index={index} />
          </button>
        ))}
        {/* Pass the countries data to the dialog */}
      </div>
      <CountryDetailDialog
        country={selectedCountry}
        onOpenChange={setDialogOpen}
        open={dialogOpen}
      />{" "}
    </div>
  );
}
