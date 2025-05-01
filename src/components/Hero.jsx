import { motion } from "framer-motion";
import { Globe, MapPin, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/auth";
import { Link } from "react-router-dom";

export function Hero({ setSearchTerm }) {
  const { currentUser } = useAuth();

  return (
    <div className="relative grid place-items-center min-h-screen bg-gradient-to-br overflow-hidden -m-4 mb-6 md:mb-12">
      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 h-full flex items-center">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <h1 className=" text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-blue-900 dark:text-white mb-4 md:mb-8">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-indigo-600 dark:from-blue-300 dark:to-teal-200">
                Explore the World
              </span>
            </h1>

            <p className="text-base sm:text-xl md:text-2xl text-blue-800 dark:text-blue-100 max-w-3xl mx-auto">
              Discover detailed information about every country on Earth.
              Population, languages, currencies, and more at your fingertips.
            </p>
          </motion.div>

          {/* Search bar - only shown when logged in */}
          {currentUser ? (
            <>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="mb-8 md:mb-10"
              >
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const searchTerm =
                      e.target.elements.searchInput.value.trim();
                    setSearchTerm(searchTerm);
                  }}
                  className="relative max-w-2xl mx-auto"
                >
                  <input
                    type="text"
                    name="searchInput"
                    className="w-full py-3 md:py-4 px-6 pr-16 rounded-full 
                  bg-white dark:bg-white/10 
                  border border-blue-100 dark:border-white/20 
                  text-blue-900 dark:text-white 
                  placeholder-blue-400 dark:placeholder-blue-200/70 
                  shadow-md dark:shadow-none
                  focus:outline-none focus:ring-2 focus:ring-blue-400"
                    placeholder="Search for a country..."
                  />
                  <button
                    type="submit"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 rounded-full transition-colors"
                  >
                    <Search className="h-5 w-5 text-white" />
                  </button>
                </form>
              </motion.div>
              {/* Action buttons - conditionally adjust based on auth status */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="flex flex-col sm:flex-row gap-3 md:gap-6 justify-center"
              >
                <Button
                  size="lg"
                  className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700 
                text-white px-8 py-6 rounded-full text-lg flex items-center gap-2 cursor-pointer
                shadow-lg shadow-blue-200 dark:shadow-blue-900/30"
                  onClick={() =>
                    window.scrollTo({
                      top: window.innerHeight - 40,
                      behavior: "smooth",
                    })
                  }
                >
                  <Globe className="h-5 w-5" />
                  Explore All Countries
                </Button>

                <Link
                  to="/compare"
                  className="border-blue-200 bg-white/80 backdrop-blur-sm cursor-pointer
                  hover:bg-blue-50 hover:border-blue-300
                  dark:border-white/20 dark:bg-white/5 dark:backdrop-blur-md 
                  dark:hover:bg-white/10 
                  text-blue-700 dark:text-white 
                  px-5 py-2.5 rounded-full text-lg flex items-center justify-center gap-2
                  shadow-lg shadow-blue-100 dark:shadow-none"
                >
                  <Search className="h-5 w-5" />
                  Compare Countries
                </Link>
              </motion.div>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="mb-8 md:mb-16"
            >
              <div className="relative max-w-2xl mx-auto p-6 rounded-lg bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800">
                <p className="text-blue-800 dark:text-blue-200">
                  Please log in to access the search functionality and explore
                  countries.
                </p>
                <div className="mt-5">
                  <Link
                    to="/login"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full md:text-lg  gap-2 shadow-lg shadow-blue-200 dark:shadow-blue-900/30"
                  >
                    Log In
                  </Link>
                </div>
              </div>
            </motion.div>
          )}

          {/* Footer stat */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="mt-8 text-black dark:text-blue-200 flex md:flex-row flex-col items-center justify-center gap-2"
          >
            <MapPin className="h-5 w-5" />
            <span className="md:text-lg">
              Discover 250+ countries and territories
            </span>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
