import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Globe, MapPin, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  // Handle navigation without using react-router
  const handleNavigation = (path) => {
    console.log(`Navigating to: ${path}`);
    // Example alternative: window.location.href = path;
  };

  return (
    <div className="relative grid place-items-center min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-white dark:from-slate-900 dark:via-blue-900 dark:to-slate-800 overflow-hidden">
      {/* Abstract globe elements */}
      <div className="absolute inset-0">
        <svg
          className="opacity-10 dark:opacity-10"
          width="100%"
          height="100%"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="grid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.5"
                className="text-blue-900 dark:text-white"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          <circle
            cx="50%"
            cy="50%"
            r="30%"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
            className="text-blue-900 dark:text-white"
          />
          <circle
            cx="50%"
            cy="50%"
            r="20%"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
            className="text-blue-900 dark:text-white"
          />
          <circle
            cx="50%"
            cy="50%"
            r="10%"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
            className="text-blue-900 dark:text-white"
          />
        </svg>
      </div>

      {/* Floating dots representing countries */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-blue-600 dark:bg-white opacity-20 dark:opacity-30"
            style={{
              width: Math.random() * 5 + 2,
              height: Math.random() * 5 + 1,
            }}
            animate={{
              x: [
                `${Math.random() * 100}vw`,
                `${Math.random() * 100}vw`,
                `${Math.random() * 100}vw`,
              ],
              y: [
                `${Math.random() * 100}vh`,
                `${Math.random() * 100}vh`,
                `${Math.random() * 100}vh`,
              ],
            }}
            transition={{
              duration: Math.random() * 100 + 80,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 h-full flex items-center">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <h1 className=" text-3xl sm:text-5xl md:text-7xl font-bold tracking-tight text-blue-900 dark:text-white mb-4 md:mb-8">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-indigo-600 dark:from-blue-300 dark:to-teal-200">
                Explore the World
              </span>
            </h1>

            <p className="text-base sm:text-xl md:text-2xl text-blue-800 dark:text-blue-100 max-w-3xl mx-auto">
              Discover detailed information about every country on Earth.
              Population, languages, currencies, and more at your fingertips.
            </p>
          </motion.div>

          {/* Search bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mb-8 md:mb-16"
          >
            <div className="relative max-w-2xl mx-auto">
              <input
                type="text"
                className="w-full py-4 px-6 pr-16 rounded-full 
                bg-white dark:bg-white/10 
                border border-blue-100 dark:border-white/20 
                text-blue-900 dark:text-white 
                placeholder-blue-400 dark:placeholder-blue-200/70 
                shadow-md dark:shadow-none
                focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="Search for a country..."
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 rounded-full transition-colors">
                <Search className="h-5 w-5 text-white" />
              </button>
            </div>
          </motion.div>

          {/* Action buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-3 md:gap-6 justify-center"
          >
            <Button
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700 
                text-white px-8 py-6 rounded-full text-lg flex items-center gap-2 
                shadow-lg shadow-blue-200 dark:shadow-blue-900/30"
              onClick={() => handleNavigation("/explore")}
            >
              <Globe className="h-5 w-5" />
              Explore All Countries
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="border-blue-200 bg-white/80 backdrop-blur-sm 
                hover:bg-blue-50 hover:border-blue-300
                dark:border-white/20 dark:bg-white/5 dark:backdrop-blur-md 
                dark:hover:bg-white/10 
                text-blue-700 dark:text-white 
                px-8 py-6 rounded-full text-lg flex items-center gap-2
                shadow-lg shadow-blue-100 dark:shadow-none"
              onClick={() => handleNavigation("/compare")}
            >
              <Search className="h-5 w-5" />
              Compare Countries
            </Button>
          </motion.div>

          {/* Footer stat */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="mt-8 md:mt-16 text-blue-700 dark:text-blue-200 flex items-center justify-center gap-2"
          >
            <MapPin className="h-5 w-5" />
            <span className="text-lg">
              Discover 250+ countries and territories
            </span>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
