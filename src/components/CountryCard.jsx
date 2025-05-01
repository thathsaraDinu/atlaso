import { useMemo } from "react";
import { motion } from "framer-motion";
import { Heart, Users, MapPin } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { formatNumber, getCountryEmojiFlag, regionColors } from "@/lib/utils";

export function CountryCard({ country, index }) {

  // Extract first capital city or N/A
  const capital = useMemo(() => {
    return country.capital && country.capital.length > 0
      ? country.capital[0]
      : "N/A";
  }, [country]);


  return (
    <motion.div
      key={index}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: 0.05 * index }}
      className="transition-transform duration-300 hover:-translate-y-1 h-full"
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
              <div className="flex flex-col space-y-1 items-start">
                <h3 className="font-bold text-lg line-clamp-1 text-start">
                  {getCountryEmojiFlag(country.cca2)} {country.name.common}
                </h3>
                <p className="text-xs text-muted-foreground text-start">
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
