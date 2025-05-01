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
import CountryCardGrid from "./CountryCardGrid";
import { toast } from "sonner";

export function CountryList({ searchTerm }) {
  const [loading, setLoading] = useState(true);
  const [countries, setCountries] = useState([]);
  const [selectedRegion, setSelectedRegion] = useState("");

  const fetchCountries = useCallback(async () => {
    try {
      setLoading(true);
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
  }, [fetchCountries]);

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
        toast.error("Error fetching countries by region: " + error);
      }
    };

    if (selectedRegion) {
      fetchCountriesByRegion();
    } else {
      // If no region is selected, fetch all countries again
      fetchCountries();
    }
  }, [selectedRegion, fetchCountries]);

  // handle search term
  useEffect(() => {
    if (searchTerm) {
      window.scrollTo({ top: window.innerHeight - 40, behavior: "smooth" });
      const fetchCountriesBySearchTerm = async () => {
        try {
          setLoading(true);
          const response = await CountriesService.getCountriesByName(
            searchTerm
          );
          setCountries(response);
          setLoading(false);
        } catch (error) {
          setLoading(false);
          toast.error("Error fetching countries by search term: " + error);
        }
      };

      fetchCountriesBySearchTerm();
    } else {
      // If no search term is provided, fetch all countries again
      fetchCountries();
    }
  }, [searchTerm, fetchCountries]);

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

  return (
    <div className="container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4 "
      >
        <div className="text-sm text-muted-foreground">
          Showing{" "}
          {searchTerm ? (
            <span className="font-medium">results for "{searchTerm}"</span>
          ) : (
            <>
              <span className="font-medium">{countries.length} </span>
              <span>countries</span>
            </>
          )}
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
      </motion.div>
      <CountryCardGrid countries={countries} loading={loading} />
    </div>
  );
}
