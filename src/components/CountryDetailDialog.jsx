import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Globe,
  MapPin,
  Users,
  Languages,
  Banknote,
  Map,
  ExternalLink,
  ChevronRight,
} from "lucide-react";
import { formatNumber, getCountryEmojiFlag, regionColors } from "@/lib/utils";

export function CountryDetailDialog({ country, open, onOpenChange }) {
  const [activeTab, setActiveTab] = useState("general");

  // Reset to general tab when dialog opens or country changes
  useEffect(() => {
    if (open) {
      setActiveTab("general");
    }
  }, [open, country]);

  if (!country) return null;

  // Format currencies
  const currencies = country.currencies ? (
    Object.entries(country.currencies).map(([code, details]) => (
      <Badge key={code} variant="outline" className="mr-1 mb-1">
        {code} ({details.symbol || "-"})
      </Badge>
    ))
  ) : (
    <span className="text-muted-foreground">No currency data</span>
  );

  // Format languages
  const languages = country.languages ? (
    Object.entries(country.languages).map(([code, name]) => (
      <Badge key={code} variant="outline" className="mr-1 mb-1">
        {name}
      </Badge>
    ))
  ) : (
    <span className="text-muted-foreground">No language data</span>
  );

  // Get region color
  const regionColor = regionColors[country.region] || "bg-slate-600";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl p-0 overflow-hidden max-h-[90vh] overflow-y-auto md:max-w-2xl">
        <DialogTitle className="sr-only">
          {country.name.common} - Country Details
        </DialogTitle>
        {/* Hero Section with Flag Background */}
        <div
          className="relative h-48 overflow-hidden"
          style={{
            backgroundImage: `url(${country.flags.svg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/30 backdrop-blur-sm flex flex-col justify-end p-6 text-white">
            <div className="flex items-center gap-3">
              <span className="text-4xl">
                {getCountryEmojiFlag(country.cca2)}
              </span>
              <div>
                <h2 className="text-3xl font-bold">{country.name.common}</h2>
                <p className="text-sm opacity-90">{country.name.official}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 mt-2">
              <Badge className={`${regionColor} border-none text-white`}>
                {country.region}
              </Badge>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-px bg-muted">
          <div className="bg-card p-3 flex flex-col items-center justify-center text-center">
            <Users className="h-5 w-5 text-muted-foreground mb-1" />
            <div className="text-sm text-muted-foreground">Population</div>
            <div className="font-bold">{formatNumber(country.population)}</div>
          </div>
          <div className="bg-card p-3 flex flex-col items-center justify-center text-center">
            <MapPin className="h-5 w-5 text-muted-foreground mb-1" />
            <div className="text-sm text-muted-foreground">Capital</div>
            <div className="font-bold">
              {country.capital && country.capital.length > 0
                ? country.capital[0]
                : "N/A"}
            </div>
          </div>
          <div className="bg-card p-3 flex flex-col items-center justify-center text-center">
            <Map className="h-5 w-5 text-muted-foreground mb-1" />
            <div className="text-sm text-muted-foreground">Area</div>
            <div className="font-bold">
              {country.area ? `${formatNumber(country.area)} km²` : "N/A"}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="p-6 overflow-y-auto">
          <Tabs
            defaultValue="general"
            value={activeTab}
            onValueChange={setActiveTab}
            className="w-full"
          >
            <TabsList className="grid grid-cols-2 mb-6">
              <TabsTrigger className="cursor-pointer" value="general">
                General Info
              </TabsTrigger>
              <TabsTrigger className="cursor-pointer" value="culture">
                Culture & Economy
              </TabsTrigger>
            </TabsList>

            <TabsContent value="general" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left Column */}
                <div className="space-y-6">
                  <div className="rounded-lg border overflow-hidden">
                    <div className="bg-muted px-4 py-2 font-medium">
                      Location
                    </div>
                    <div className="p-4 space-y-3">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <Globe className="h-4 w-4 text-muted-foreground" />
                          <span>Region</span>
                        </div>
                        <span className="font-medium text-end">
                          {country.region || "N/A"}
                        </span>
                      </div>

                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span>Capital</span>
                        </div>
                        <span className="font-medium text-end">
                          {country.capital && country.capital.length > 0
                            ? country.capital[0]
                            : "N/A"}
                        </span>
                      </div>

                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <Map className="h-4 w-4 text-muted-foreground" />
                          <span>Area</span>
                        </div>
                        <span className="font-medium text-end">
                          {country.area
                            ? `${formatNumber(country.area)} km²`
                            : "N/A"}
                        </span>
                      </div>

                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4 text-muted-foreground" />
                          <span>Population</span>
                        </div>
                        <span className="font-medium text-end">
                          {formatNumber(country.population)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  {/* Maps */}
                  {country.maps &&
                    (country.maps.googleMaps ||
                      country.maps.openStreetMaps) && (
                      <div className="rounded-lg border overflow-hidden">
                        <div className="bg-muted px-4 py-2 font-medium">
                          Maps & Links
                        </div>
                        <div className="p-4 space-y-2">
                          {country.maps.googleMaps && (
                            <Button
                              variant="outline"
                              size="sm"
                              className="w-full justify-between"
                              asChild
                            >
                              <a
                                href={country.maps.googleMaps}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <span>Google Maps</span>
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            </Button>
                          )}
                          {country.maps.openStreetMaps && (
                            <Button
                              variant="outline"
                              size="sm"
                              className="w-full justify-between"
                              asChild
                            >
                              <a
                                href={country.maps.openStreetMaps}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <span>OpenStreetMap</span>
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            </Button>
                          )}
                        </div>
                      </div>
                    )}

                  <div className="rounded-lg border overflow-hidden">
                    <div className="bg-muted px-4 py-2 font-medium">
                      Country Code
                    </div>
                    <div className="p-4 space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">ISO Code</span>
                        <span className="font-medium text-end">
                          {country.cca2 || "N/A"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="culture" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left Column */}
                <div className="space-y-6">
                  <div className="rounded-lg border overflow-hidden">
                    <div className="bg-muted px-4 py-2 font-medium flex items-center">
                      <Languages className="h-4 w-4 mr-2" />
                      Languages
                    </div>
                    <div className="p-4">
                      <div className="flex flex-wrap">{languages}</div>
                    </div>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  <div className="rounded-lg border overflow-hidden">
                    <div className="bg-muted px-4 py-2 font-medium flex items-center">
                      <Banknote className="h-4 w-4 mr-2" />
                      Currencies
                    </div>
                    <div className="p-4">
                      <div className="flex flex-wrap">{currencies}</div>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Footer */}
        <div className="border-t p-4 flex justify-between items-center">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          {country.maps?.googleMaps && (
            <Button asChild>
              <a
                href={country.maps.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center"
              >
                View on Google Maps
                <ChevronRight className="ml-1 h-4 w-4" />
              </a>
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
