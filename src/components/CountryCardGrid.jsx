import React from "react";
import { CountryCard } from "./CountryCard";
import { Skeleton } from "./ui/skeleton";
import { Globe2 } from "lucide-react";
import { useState } from "react";
import { CountryDetailDialog } from "./CountryDetailDialog";

export default function CountryCardGrid({
  countries,
  loading,
  error,
  searchTerm,
}) {
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleCountryClick = (country, e) => {
    e.preventDefault(); // Prevent the navigation from CountryCard
    setSelectedCountry(country);
    setDialogOpen(true);
  };
  if (loading) {
    return (
      <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 container mx-auto px-4 gap-5">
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

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center container mx-auto">
        <h2 className="text-2xl font-bold">Error</h2>
        <p className="text-muted-foreground mt-2">
          {error || "Something went wrong. Please try again later."}
        </p>
      </div>
    );
  }

  if (countries?.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center container mx-auto">
        <Globe2 className="h-16 w-16 text-muted-foreground mb-4" />
        <h2 className="text-2xl font-bold">No countries found</h2>
        <p className="text-muted-foreground mt-2">
          {searchTerm
            ? `No results for "${searchTerm}". Try a different search term.`
            : "Try changing your filters or search criteria."}
        </p>
      </div>
    );
  }

  return (
    <div className="container mx-auto space-y-6">
      <div className="text-sm text-muted-foreground">
        {countries.length > 0 && (
          <>
            <span>
              Showing {countries.length} result{countries.length != 1 && "s"}{" "}
            </span>
            {searchTerm && <span>for "{searchTerm}"</span>}
          </>
        )}
      </div>
      <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 px-4">
        {countries?.map((country, index) => (
          <button
            key={index}
            onClick={(e) => handleCountryClick(country, e)}
            className="cursor-pointer"
          >
            <CountryCard key={country.cca3} country={country} index={index} />
          </button>
        ))}
      </div>{" "}
      <CountryDetailDialog
        country={selectedCountry}
        onOpenChange={setDialogOpen}
        open={dialogOpen}
      />{" "}
    </div>
  );
}
