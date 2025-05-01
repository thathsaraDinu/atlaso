"use client";

import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Globe,
  MapPin,
  Users,
  Languages,
  Banknote,
  Clock,
  Phone,
  Flag,
  Car,
  Building,
  Map,
  Info,
  ExternalLink,
  Check,
  X,
  ChevronRight,
} from "lucide-react";
import { formatNumber, getCountryEmojiFlag, regionColors } from "@/lib/utils";

export function CountryDetailDialog({ country, open, onOpenChange }) {
  const [activeTab, setActiveTab] = useState("overview");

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

  // Format borders
  const borders =
    country.borders && country.borders.length > 0 ? (
      country.borders.map((border) => (
        <Badge key={border} variant="secondary" className="mr-1 mb-1">
          {border}
        </Badge>
      ))
    ) : (
      <span className="text-muted-foreground">No bordering countries</span>
    );

  // Format timezones
  const timezones =
    country.timezones && country.timezones.length > 0 ? (
      country.timezones.map((timezone) => (
        <Badge key={timezone} variant="outline" className="mr-1 mb-1">
          {timezone}
        </Badge>
      ))
    ) : (
      <span className="text-muted-foreground">No timezone data</span>
    );

  // Get region color
  const regionColor = regionColors[country.region] || "bg-slate-600";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl p-0 overflow-hidden max-h-[90vh] overflow-y-auto md:max-w-xl">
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
              {country.subregion && (
                <Badge
                  variant="outline"
                  className="text-white border-white/30 bg-white/10"
                >
                  {country.subregion}
                </Badge>
              )}
            </div>
          </div>

          {/* Close button */}
          <button
            onClick={() => onOpenChange(false)}
            className="absolute top-4 right-4 p-1 rounded-full bg-black/30 text-white hover:bg-black/50 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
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
        <div
          className="p-6 overflow-y-auto"
          style={{ maxHeight: "calc(90vh - 48px - 57px - 64px)" }}
        >
          <Tabs
            defaultValue="overview"
            value={activeTab}
            onValueChange={setActiveTab}
            className="w-full"
          >
            <TabsList className="grid grid-cols-4 mb-6">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="geography">Geography</TabsTrigger>
              <TabsTrigger value="culture">Culture</TabsTrigger>
              <TabsTrigger value="codes">Codes</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left Column */}
                <div className="space-y-6">
                  <div className="rounded-lg border overflow-hidden">
                    <div className="bg-muted px-4 py-2 font-medium">
                      Basic Information
                    </div>
                    <div className="p-4 space-y-3">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <Globe className="h-4 w-4 text-muted-foreground" />
                          <span>Continent</span>
                        </div>
                        <span className="font-medium">
                          {country.continents
                            ? country.continents.join(", ")
                            : "N/A"}
                        </span>
                      </div>

                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <Car className="h-4 w-4 text-muted-foreground" />
                          <span>Drives on</span>
                        </div>
                        <span className="font-medium capitalize">
                          {country.car?.side || "N/A"}
                        </span>
                      </div>

                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span>Week starts on</span>
                        </div>
                        <span className="font-medium capitalize">
                          {country.startOfWeek || "N/A"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-lg border overflow-hidden">
                    <div className="bg-muted px-4 py-2 font-medium">Status</div>
                    <div className="p-4 space-y-3">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <Info className="h-4 w-4 text-muted-foreground" />
                          <span>Independent</span>
                        </div>
                        <span className="font-medium">
                          {country.independent === true ? (
                            <Check className="h-4 w-4 text-green-500" />
                          ) : country.independent === false ? (
                            <X className="h-4 w-4 text-red-500" />
                          ) : (
                            "N/A"
                          )}
                        </span>
                      </div>

                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <Globe className="h-4 w-4 text-muted-foreground" />
                          <span>UN Member</span>
                        </div>
                        <span className="font-medium">
                          {country.unMember === true ? (
                            <Check className="h-4 w-4 text-green-500" />
                          ) : country.unMember === false ? (
                            <X className="h-4 w-4 text-red-500" />
                          ) : (
                            "N/A"
                          )}
                        </span>
                      </div>

                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span>Landlocked</span>
                        </div>
                        <span className="font-medium">
                          {country.landlocked === true ? (
                            <Check className="h-4 w-4 text-green-500" />
                          ) : country.landlocked === false ? (
                            <X className="h-4 w-4 text-red-500" />
                          ) : (
                            "N/A"
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  {/* Coat of Arms */}
                  {country.coatOfArms && country.coatOfArms.svg && (
                    <div className="rounded-lg border overflow-hidden">
                      <div className="bg-muted px-4 py-2 font-medium">
                        Coat of Arms
                      </div>
                      <div className="p-4 flex items-center justify-center bg-muted/10 h-48">
                        <img
                          src={country.coatOfArms.svg || "/placeholder.svg"}
                          alt={`Coat of Arms of ${country.name.common}`}
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                    </div>
                  )}

                  {/* Maps */}
                  {country.maps &&
                    (country.maps.googleMaps ||
                      country.maps.openStreetMaps) && (
                      <div className="rounded-lg border overflow-hidden">
                        <div className="bg-muted px-4 py-2 font-medium">
                          Maps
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
                </div>
              </div>
            </TabsContent>

            <TabsContent value="geography" className="space-y-6">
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
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span>Latitude/Longitude</span>
                        </div>
                        <span className="font-medium">
                          {country.latlng
                            ? `${country.latlng[0]}, ${country.latlng[1]}`
                            : "N/A"}
                        </span>
                      </div>

                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <Globe className="h-4 w-4 text-muted-foreground" />
                          <span>Region</span>
                        </div>
                        <span className="font-medium">
                          {country.region || "N/A"}
                        </span>
                      </div>

                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <Globe className="h-4 w-4 text-muted-foreground" />
                          <span>Subregion</span>
                        </div>
                        <span className="font-medium">
                          {country.subregion || "N/A"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Borders */}
                  <div className="rounded-lg border overflow-hidden">
                    <div className="bg-muted px-4 py-2 font-medium">
                      Borders
                    </div>
                    <div className="p-4">
                      <div className="flex flex-wrap">{borders}</div>
                    </div>
                  </div>
                </div>

                {/* Right Column - Map Preview */}
                <div className="rounded-lg border overflow-hidden h-full">
                  <div className="bg-muted px-4 py-2 font-medium">
                    Map Preview
                  </div>
                  <div className="h-[300px] bg-muted/10 flex items-center justify-center p-4">
                    {country.latlng ? (
                      <iframe
                        title={`Map of ${country.name.common}`}
                        width="100%"
                        height="100%"
                        frameBorder="0"
                        src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${country.name.common}&center=${country.latlng[0]},${country.latlng[1]}&zoom=5`}
                        allowFullScreen
                      />
                    ) : (
                      <div className="text-muted-foreground">
                        Map preview not available
                      </div>
                    )}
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

                {/* Right Column */}
                <div className="space-y-6">
                  <div className="rounded-lg border overflow-hidden">
                    <div className="bg-muted px-4 py-2 font-medium flex items-center">
                      <Clock className="h-4 w-4 mr-2" />
                      Timezones
                    </div>
                    <div className="p-4">
                      <div className="flex flex-wrap">{timezones}</div>
                    </div>
                  </div>

                  {country.demonyms && (
                    <div className="rounded-lg border overflow-hidden">
                      <div className="bg-muted px-4 py-2 font-medium">
                        Demonyms
                      </div>
                      <div className="p-4 space-y-3">
                        {Object.entries(country.demonyms).map(
                          ([lang, value]) => (
                            <div
                              key={lang}
                              className="flex justify-between items-center"
                            >
                              <span className="text-muted-foreground">
                                {lang.toUpperCase()}
                              </span>
                              <span className="font-medium">
                                {value.m} (m) / {value.f} (f)
                              </span>
                            </div>
                          )
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="codes" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left Column */}
                <div className="space-y-6">
                  <div className="rounded-lg border overflow-hidden">
                    <div className="bg-muted px-4 py-2 font-medium">
                      Country Codes
                    </div>
                    <div className="p-4 space-y-3">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <Flag className="h-4 w-4 text-muted-foreground" />
                          <span>ISO Alpha-2</span>
                        </div>
                        <span className="font-medium">
                          {country.cca2 || "N/A"}
                        </span>
                      </div>

                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <Flag className="h-4 w-4 text-muted-foreground" />
                          <span>ISO Alpha-3</span>
                        </div>
                        <span className="font-medium">
                          {country.cca3 || "N/A"}
                        </span>
                      </div>

                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <Flag className="h-4 w-4 text-muted-foreground" />
                          <span>ISO Numeric</span>
                        </div>
                        <span className="font-medium">
                          {country.ccn3 || "N/A"}
                        </span>
                      </div>

                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <Building className="h-4 w-4 text-muted-foreground" />
                          <span>Top-level domain</span>
                        </div>
                        <span className="font-medium">
                          {country.tld ? country.tld.join(", ") : "N/A"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Phone codes */}
                  <div className="rounded-lg border overflow-hidden">
                    <div className="bg-muted px-4 py-2 font-medium flex items-center">
                      <Phone className="h-4 w-4 mr-2" />
                      Phone Codes
                    </div>
                    <div className="p-4 space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">
                          Calling Code
                        </span>
                        <span className="font-medium">
                          {country.idd?.root && country.idd?.suffixes
                            ? `${country.idd.root}${country.idd.suffixes[0]}`
                            : "N/A"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  {/* Alternative Spellings */}
                  {country.altSpellings && country.altSpellings.length > 0 && (
                    <div className="rounded-lg border overflow-hidden">
                      <div className="bg-muted px-4 py-2 font-medium">
                        Alternative Spellings
                      </div>
                      <div className="p-4">
                        <div className="flex flex-wrap">
                          {country.altSpellings.map((spelling) => (
                            <Badge
                              key={spelling}
                              variant="outline"
                              className="mr-1 mb-1"
                            >
                              {spelling}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Translations */}
                  {country.translations && (
                    <div className="rounded-lg border overflow-hidden">
                      <div className="bg-muted px-4 py-2 font-medium">
                        Translations
                      </div>
                      <div className="p-4 max-h-[300px] overflow-y-auto">
                        <div className="space-y-2">
                          {Object.entries(country.translations)
                            .slice(0, 10)
                            .map(([lang, value]) => (
                              <div
                                key={lang}
                                className="flex justify-between items-center"
                              >
                                <span className="text-muted-foreground">
                                  {lang.toUpperCase()}
                                </span>
                                <span className="font-medium">
                                  {value.common}
                                </span>
                              </div>
                            ))}
                          {Object.keys(country.translations).length > 10 && (
                            <div className="text-center text-sm text-muted-foreground pt-2">
                              + {Object.keys(country.translations).length - 10}{" "}
                              more translations
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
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
