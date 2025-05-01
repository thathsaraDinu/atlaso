import { CountryList } from "@/components/CountryListHome";
import { Hero } from "@/components/Hero";
import { useAuth } from "@/contexts/auth";
import React from "react";
import { useState } from "react";

export const Home = () => {
  const { currentUser } = useAuth();

  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="space-y-6 md:space-y-12 mb-20">
      <Hero setSearchTerm={setSearchTerm} />
      {currentUser ? (
        <>
          <CountryList searchTerm={searchTerm} />
        </>
      ) : (
        <></>
      )}
    </div>
  );
};
