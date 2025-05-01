"use client";

import { useState } from "react";
import {
  X,
  Search,
  Loader2,
  Globe,
  MapPin,
  Flag,
  Navigation,
  Compass,
  Map,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import CountryCardGrid from "@/components/CountryCardGrid";
import CountriesService from "@/services/countriesService";

// Popular country codes for quick search
const popularCountries = [
  { code: "us", name: "United States" },
  { code: "gb", name: "United Kingdom" },
  { code: "ca", name: "Canada" },
  { code: "au", name: "Australia" },
  { code: "jp", name: "Japan" },
  { code: "de", name: "Germany" },
  { code: "fr", name: "France" },
  { code: "br", name: "Brazil" },
  { code: "in", name: "India" },
];

export default function CountrySearchByCodes() {
  const [searchInput, setSearchInput] = useState("");
  const [countryCodes, setCountryCodes] = useState([]);
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const addCountryCode = () => {
    const code = searchInput.trim().toLowerCase();
    if (code && !countryCodes.includes(code)) {
      const newCodes = [...countryCodes, code];
      setCountryCodes(newCodes);
      setSearchInput("");
      searchCountries(newCodes);
    }
  };

  const removeCountryCode = (codeToRemove) => {
    const newCodes = countryCodes.filter((code) => code !== codeToRemove);
    setError(null);
    setCountryCodes(newCodes);
    if (newCodes.length > 0) {
      searchCountries(newCodes);
    } else {
      setCountries([]);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addCountryCode();
    }
  };

  const searchCountries = async (codes = countryCodes) => {
    if (codes.length === 0) {
      setError("Please add at least one country code");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await CountriesService.getCountriesByCodes(codes);

      if (result.error) {
        setError(result.error);
        setCountries([]);
      } else {
        setCountries(Array.isArray(result) ? result : []);
      }
    } catch (err) {
      if (err === "Not Found" || err === "Bad Request") {
        setCountries([]);
      } else {
        setError("Error fetching countries: " + err);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleQuickSearch = (code) => {
    setCountryCodes([code]);
    setSearchInput("");
    searchCountries([code]);
  };

  return (
    <div className="space-y-6 md:space-y-12 my-12">
      {/* Creative Header Section */}
      <div className="relative overflow-hidden h-[80vh] md:h-[60vh] grid place-items-center">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 ">
          <div className="absolute top-10 left-[10%] animate-pulse">
            <Globe className="h-16 w-16 text-primary" />
          </div>
          <div
            className="absolute top-20 right-[15%] animate-pulse"
            style={{ animationDelay: "1s" }}
          >
            <MapPin className="h-12 w-12 text-primary" />
          </div>
          <div
            className="absolute bottom-10 left-[20%] animate-pulse"
            style={{ animationDelay: "1.5s" }}
          >
            <Flag className="h-14 w-14 text-primary" />
          </div>
          <div
            className="absolute bottom-20 right-[25%] animate-pulse"
            style={{ animationDelay: "0.7s" }}
          >
            <Navigation className="h-10 w-10 text-primary" />
          </div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-5 leading-[1.1] sm:leading-[1.2] bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-indigo-600 dark:from-blue-200 dark:to-indigo-400 ">
              Country Code Explorer
            </h1>

            <div className="flex items-center justify-center flex-wrap gap-2 mb-6">
              <Badge
                variant="outline"
                className="text-sm py-1 border-primary/30"
              >
                <Globe className="h-3.5 w-3.5 mr-1" />
                ISO 3166
              </Badge>
              <Badge
                variant="outline"
                className="text-sm py-1 border-primary/30"
              >
                <Flag className="h-3.5 w-3.5 mr-1" />
                Alpha-2 Codes
              </Badge>
              <Badge
                variant="outline"
                className="text-sm py-1 border-primary/30"
              >
                <Compass className="h-3.5 w-3.5 mr-1" />
                Global Standard
              </Badge>
            </div>

            <p className="text-xl mb-2 max-w-2xl mx-auto">
              Explore countries using their two-letter country codes
            </p>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Enter codes like <span className="font-semibold">US</span> for
              United States,
              <span className="font-semibold"> JP</span> for Japan, or
              <span className="font-semibold"> DE</span> for Germany to discover
              information about countries around the world.
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4">
        {/* Quick search section moved below header */}
        <div className="bg-card border rounded-lg p-4 mb-8">
          <h2 className="font-medium mb-2 flex items-center">
            <Search className="h-4 w-4 mr-2 text-muted-foreground" />
            Try these popular country codes:
          </h2>
          <div className="flex flex-wrap gap-2">
            {popularCountries.map((country) => (
              <Badge
                key={country.code}
                variant="outline"
                className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors py-1.5"
                onClick={() => handleQuickSearch(country.code)}
              >
                {country.code.toUpperCase()} - {country.name}
              </Badge>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <div className="flex gap-2 mb-4">
            <Input
              placeholder="Enter country code (e.g., us, ca, gb)"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1"
            />
            <Button onClick={addCountryCode}>
              <Search className="h-4 w-4 mr-2" />
              Add
            </Button>
          </div>

          {countryCodes.length > 0 && (
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">
                  Selected country codes:
                </p>
                {loading && <Loader2 className="h-4 w-4 animate-spin ml-2" />}
              </div>
              <div className="flex flex-wrap gap-2">
                {countryCodes.map((code) => (
                  <Badge
                    key={code}
                    variant="secondary"
                    className="flex items-center gap-1"
                  >
                    {code.toUpperCase()}
                    <button
                      onClick={() => removeCountryCode(code)}
                      className="ml-1 rounded-full hover:bg-muted p-0.5"
                      disabled={loading}
                    >
                      <X className="h-3 w-3" />
                      <span className="sr-only">Remove {code}</span>
                    </button>
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>
        <CountryCardGrid
          countries={countries}
          loading={loading}
          error={error}
        />
      </div>
    </div>
  );
}
