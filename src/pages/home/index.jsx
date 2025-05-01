import { CountryList } from "@/components/CountryList";
import { Hero } from "@/components/Hero";
import { useAuth } from "@/contexts/auth";
import React from "react";

export const Home = () => {
  const { currentUser } = useAuth();
  return (
    <div className="space-y-6 md:space-y-12 mb-20">
      <Hero />

      {currentUser ? (
        <>
          <CountryList />
        </>
      ) : (
        <></>
      )}
    </div>
  );
};
