import CountryCardGrid from "@/components/CountryCardGrid";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import CountriesService from "@/services/countriesService";
import { Languages } from "lucide-react";
import {
  LanguagesIcon,
  Search,
  MessageSquare,
  Globe,
  Book,
} from "lucide-react";
import { useState } from "react";

export default function LanguagesPage() {
  const [searchState, setSearchState] = useState({
    countries: [],
    loading: false,
    error: null,
    searchQuery: "",
  });

  const languages = [
    "English",
    "Spanish",
    "French",
    "German",
    "Italian",
    "Portuguese",
    "Russian",
    "Chinese",
    "Arabic",
  ];

  const handleSearch = async (query) => {
    if (!query.trim()) return;

    setSearchState((prev) => ({ ...prev, loading: true, error: null }));

    try {
      const response = await CountriesService.getCountriesByLanguage(
        query.toLowerCase()
      );
      setSearchState((prev) => ({
        ...prev,
        countries: response,
        loading: false,
        searchQuery: query,
      }));
    } catch (error) {
      if (error === "Not Found") {
        setSearchState((prev) => ({
          ...prev,
          countries: [],
          loading: false,
          searchQuery: query,
        }));
      } else {
        setSearchState((prev) => ({
          ...prev,
          error: "Error fetching countries: " + error,
          loading: false,
        }));
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const query = formData.get("searchInput").trim();
    handleSearch(query);
  };

  return (
    <div className="space-y-6 md:space-y-12 my-12">
      {/* Hero Section */}
      <div className="relative overflow-hidden h-[80vh] md:h-[60vh] grid place-items-center">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-10 left-[10%] animate-pulse">
            <Languages className="h-16 w-16 text-primary" />
          </div>
          <div
            className="absolute top-20 right-[15%] animate-pulse"
            style={{ animationDelay: "1s" }}
          >
            <Book className="h-12 w-12 text-primary" />
          </div>
          <div
            className="absolute bottom-10 left-[20%] animate-pulse"
            style={{ animationDelay: "1.5s" }}
          >
            <MessageSquare className="h-14 w-14 text-primary" />
          </div>
          <div
            className="absolute bottom-20 right-[25%] animate-pulse"
            style={{ animationDelay: "0.7s" }}
          >
            <Globe className="h-10 w-10 text-primary" />
          </div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-5 leading-[1.1] sm:leading-[1.2] bg-clip-text text-transparent bg-gradient-to-r from-violet-700 to-purple-700 dark:from-violet-200 dark:to-purple-400">
              Language Explorer
            </h1>

            <div className="flex items-center justify-center flex-wrap gap-2 mb-6">
              <Badge
                variant="outline"
                className="text-sm py-1 border-primary/30"
              >
                <LanguagesIcon className="h-3.5 w-3.5 mr-1" />
                Global Languages
              </Badge>
            </div>

            <p className="text-xl mb-2 max-w-2xl mx-auto">
              Discover languages from around the world
            </p>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Search by language codes like{" "}
              <span className="font-semibold">en</span> for English,
              <span className="font-semibold"> es</span> for Spanish, or
              <span className="font-semibold"> fr</span> for French to explore
              linguistic diversity.
            </p>
          </div>
        </div>
      </div>

      {/* Search Section */}
      <div className="mx-auto px-4 space-y-6 ">
        <div>
          <h2 className="text-2xl font-semibold text-center">
            Search by Language
          </h2>
        </div>
        <form
          onSubmit={handleSubmit}
          className="relative max-w-2xl mx-auto mb-8"
        >
          <input
            type="text"
            name="searchInput"
            className="w-full py-3 md:py-4 px-6 pr-16 rounded-full 
            bg-white dark:bg-white/10 
            border border-blue-100 dark:border-white/20 
            shadow-md dark:shadow-none
            focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Search for a language..."
            defaultValue={searchState.searchQuery}
          />
          <button
            type="submit"
            disabled={searchState.loading}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 rounded-full transition-colors disabled:opacity-50"
          >
            <Search className="h-5 w-5 text-white" />
          </button>
        </form>
        <Card className={"max-w-3xl mx-auto gap-3"}>
          <CardHeader>Filter by Language name</CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {languages.map((lang, index) => (
              <Badge
                key={index}
                variant={"outline"}
                onClick={() => handleSearch(lang)}
                className={
                  "cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors py-1.5"
                }
              >
                {lang}
              </Badge>
            ))}
          </CardContent>
        </Card>
      </div>

      <CountryCardGrid
        countries={searchState.countries}
        loading={searchState.loading}
        error={searchState.error}
        searchTerm={searchState.searchQuery}
      />
    </div>
  );
}
