import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, Users, MapPin } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardFooter,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { formatNumber, getCountryEmojiFlag, regionColors } from "@/lib/utils";

export function CountryCard({ country, index }) {
  const navigate = useNavigate();

  // Extract first capital city or N/A
  const capital = useMemo(() => {
    return country.capital && country.capital.length > 0
      ? country.capital[0]
      : "N/A";
  }, [country]);

  // Animation variants
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.05,
        duration: 0.3,
        ease: "easeOut",
      },
    }),
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      custom={index}
      transition={{ duration: 0.2 }}
      className="transition-transform duration-300 hover:-translate-y-1"
    >
      <Card className="overflow-hidden border h-full flex flex-col hover:shadow-md transition-all cursor-pointer py-0">
        <div>
          <CardHeader className="p-0">
            <AspectRatio ratio={16 / 9}>
              <img
                src={country.flags.svg}
                alt={country.flags.alt || `Flag of ${country.name.common}`}
                className="object-cover w-full h-full"
              />
            </AspectRatio>
          </CardHeader>
          <CardContent className="flex flex-col space-y-3 p-4 flex-grow">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-lg line-clamp-1">
                  {getCountryEmojiFlag(country.cca2)} {country.name.common}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {country.name.official}
                </p>
              </div>
              <Badge
                variant="outline"
                className={`${regionColors[country.region]} text-white`}
              >
                {country.region}
              </Badge>
            </div>

            <Separator />

            <div className="grid grid-cols-2 gap-2 text-sm">
              <div className="flex items-center gap-1">
                <Users className="h-3 w-3 text-muted-foreground" />
                <span className="text-muted-foreground">Population:</span>
              </div>
              <div className="font-medium text-right">
                {formatNumber(country.population)}
              </div>

              <div className="flex items-center gap-1">
                <MapPin className="h-3 w-3 text-muted-foreground" />
                <span className="text-muted-foreground">Capital:</span>
              </div>
              <div className="font-medium text-right">{capital}</div>
            </div>
          </CardContent>
        </div>
      </Card>
    </motion.div>
  );
}
