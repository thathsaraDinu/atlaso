import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Globe, MapPin, Search } from "lucide-react";

export function Hero() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0 bg-gradient-to-r backdrop-blur-sm  dark:from-slate-950/70 dark:to-slate-900/70 z-10"></div>
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/346885/pexels-photo-346885.jpeg"
          alt="World map background"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="container px-4 md:px-6 relative z-20">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight ">
              Explore the World
            </h1>
            <p className="text-lg md:text-xl text-foreground/80">
              Discover detailed information about every country on Earth.
              Population, languages, currencies, and more at your fingertips.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mt-8"
          >
            <Button
              size="lg"
              className="gap-2"
              onClick={() => navigate("/explore")}
            >
              <Globe className="h-5 w-5" />
              Explore All Countries
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="gap-2"
              onClick={() => navigate("/compare")}
            >
              <Search className="h-5 w-5" />
              Compare Countries
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="pt-12"
          >
            <div className="flex items-center justify-center gap-2 /60 text-white">
              <MapPin className="h-4 w-4" />
              <span>Discover 250+ countries and territories</span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
