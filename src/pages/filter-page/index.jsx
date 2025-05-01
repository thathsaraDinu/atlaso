import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import {
  Loader2,
  Filter,
  RefreshCw,
  Globe,
  Users,
  MapPin,
  Banknote,
  BarChart4,
} from "lucide-react";
import CountriesService from "@/services/countriesService";
import { Badge } from "@/components/ui/badge";

const regions = ["Africa", "Americas", "Asia", "Europe", "Oceania"];
const populationRanges = [
  { min: 0, max: 1000000, label: "< 1M" },
  { min: 1000000, max: 10000000, label: "1M - 10M" },
  { min: 10000000, max: 100000000, label: "10M - 100M" },
  { min: 100000000, max: 2000000000, label: "> 100M" },
];

export default function FilterPage() {
  const [countries, setCountries] = useState([]);
  const [filteredCountries, setFilteredCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Filter states
  const [selectedRegions, setSelectedRegions] = useState([]);
  const [populationRange, setPopulationRange] = useState([0, 2000000000]);
  const [areaRange, setAreaRange] = useState([0, 20000000]);
  const [hasMultipleCurrencies, setHasMultipleCurrencies] = useState(null);

  // Stats
  const [stats, setStats] = useState({
    totalCountries: 0,
    averagePopulation: 0,
    largestCountry: "",
    smallestCountry: "",
  });

  const fetchCountries = async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await CountriesService.getAllCountries();
      setCountries(data);
      setFilteredCountries(data);

      // Calculate stats
      const totalPop = data.reduce(
        (sum, country) => sum + country.population,
        0
      );
      const avgPop = Math.round(totalPop / data.length);

      const largest = [...data].sort((a, b) => b.area - a.area)[0];
      const smallest = [...data]
        .filter((c) => c.area > 0)
        .sort((a, b) => a.area - b.area)[0];

      setStats({
        totalCountries: data.length,
        averagePopulation: avgPop,
        largestCountry: largest?.name.common || "Unknown",
        smallestCountry: smallest?.name.common || "Unknown",
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "An unknown error occurred"
      );
      setCountries([]);
      setFilteredCountries([]);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...countries];

    // Filter by region
    if (selectedRegions.length > 0) {
      filtered = filtered.filter((country) =>
        selectedRegions.includes(country.region)
      );
    }

    // Filter by population
    filtered = filtered.filter(
      (country) =>
        country.population >= populationRange[0] &&
        country.population <= populationRange[1]
    );

    // Filter by area
    filtered = filtered.filter(
      (country) => country.area >= areaRange[0] && country.area <= areaRange[1]
    );

    // Filter by multiple currencies
    if (hasMultipleCurrencies !== null) {
      filtered = filtered.filter((country) => {
        const currencyCount = country.currencies
          ? Object.keys(country.currencies).length
          : 0;
        return hasMultipleCurrencies ? currencyCount > 1 : currencyCount <= 1;
      });
    }

    setFilteredCountries(filtered);
  };

  const resetFilters = () => {
    setSelectedRegions([]);
    setPopulationRange([0, 2000000000]);
    setAreaRange([0, 20000000]);
    setHasMultipleCurrencies(null);
    setFilteredCountries(countries);
  };

  // Format large numbers with commas
  const formatNumber = (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  // Toggle region selection
  const toggleRegion = (region) => {
    if (selectedRegions.includes(region)) {
      setSelectedRegions(selectedRegions.filter((r) => r !== region));
    } else {
      setSelectedRegions([...selectedRegions, region]);
    }
  };

  // Initial fetch
  useEffect(() => {
    fetchCountries();
  }, []);

  return (
    <div className="container my-20 mx-auto space-y-6 px-4 md:px-6">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Filter Card */}
        <div className="w-full md:w-1/3">
          <Card className="">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle className="text-xl flex items-center gap-2">
                    <Filter className="h-5 w-5" />
                    Filters
                  </CardTitle>
                  <CardDescription>Filter countries by metrics</CardDescription>
                </div>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={fetchCountries}
                  title="Refresh data"
                >
                  <RefreshCw className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Region Filter */}
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Globe className="h-4 w-4" />
                  Region
                </Label>
                <div className="flex flex-wrap gap-2">
                  {regions.map((region) => (
                    <Badge
                      key={region}
                      variant={
                        selectedRegions.includes(region) ? "default" : "outline"
                      }
                      className="cursor-pointer"
                      onClick={() => toggleRegion(region)}
                    >
                      {region}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Population Range */}
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  Population Range
                </Label>
                <Select
                  value={`${populationRange[0]}-${populationRange[1]}`}
                  onValueChange={(value) => {
                    const [min, max] = value.split("-").map(Number);
                    setPopulationRange([min, max]);
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select population range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0-2000000000">
                      All Populations
                    </SelectItem>
                    {populationRanges.map((range, i) => (
                      <SelectItem key={i} value={`${range.min}-${range.max}`}>
                        {range.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Area Range */}
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  Area (km²)
                </Label>
                <Select
                  value={`${areaRange[0]}-${areaRange[1]}`}
                  onValueChange={(value) => {
                    const [min, max] = value.split("-").map(Number);
                    setAreaRange([min, max]);
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select area range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0-20000000">All Areas</SelectItem>
                    <SelectItem value="0-10000">
                      Small (&lt; 10,000 km²)
                    </SelectItem>
                    <SelectItem value="10000-100000">
                      Medium (10,000 - 100,000 km²)
                    </SelectItem>
                    <SelectItem value="100000-1000000">
                      Large (100,000 - 1,000,000 km²)
                    </SelectItem>
                    <SelectItem value="1000000-20000000">
                      Very Large ({">"} 1,000,000 km²)
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Currency Filter */}
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Banknote className="h-4 w-4" />
                  Currency Status
                </Label>
                <div className="flex gap-2 flex-wrap">
                  <Button
                    variant={
                      hasMultipleCurrencies === true ? "default" : "outline"
                    }
                    size="sm"
                    onClick={() =>
                      setHasMultipleCurrencies(
                        hasMultipleCurrencies === true ? null : true
                      )
                    }
                  >
                    Multiple Currencies
                  </Button>
                  <Button
                    variant={
                      hasMultipleCurrencies === false ? "default" : "outline"
                    }
                    size="sm"
                    onClick={() =>
                      setHasMultipleCurrencies(
                        hasMultipleCurrencies === false ? null : false
                      )
                    }
                  >
                    Single Currency
                  </Button>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline" onClick={resetFilters}>
                Reset
              </Button>{" "}
              <Button onClick={applyFilters}>Apply Filters</Button>
            </CardFooter>
          </Card>
        </div>

        {/* Results Section */}
        <div className="w-full md:w-2/3">
          <Card className="h-full">
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle className="text-xl">Results</CardTitle>
                  <CardDescription>
                    Showing {filteredCountries.length} countries matching your
                    criteria
                  </CardDescription>
                </div>
                <Badge variant="outline" className="px-3 py-1">
                  {filteredCountries.length} of {countries.length} countries
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              {error ? (
                <div className="text-red-500 p-4 border border-red-200 rounded-md">
                  {error}
                </div>
              ) : loading ? (
                <div className="flex justify-center items-center h-[400px]">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : (
                <div className="rounded-md border">
                  <div className="overflow-hidden">
                    <div className="max-h-[400px] overflow-y-auto">
                      <Table>
                        <TableHeader className="sticky top-0 bg-background z-10">
                          <TableRow>
                            <TableHead>Flag</TableHead>
                            <TableHead>Name</TableHead>
                            <TableHead>Region</TableHead>
                            <TableHead className="text-right">
                              Population
                            </TableHead>
                            <TableHead className="text-right">
                              Area (km²)
                            </TableHead>
                            <TableHead>Capital</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {filteredCountries.length === 0 ? (
                            <TableRow>
                              <TableCell
                                colSpan={6}
                                className="h-24 text-center"
                              >
                                No results found.
                              </TableCell>
                            </TableRow>
                          ) : (
                            filteredCountries.map((country, i) => (
                              <TableRow key={i}>
                                <TableCell>
                                  {country.flags && (
                                    <img
                                      src={
                                        country.flags.png || "/placeholder.svg"
                                      }
                                      alt={`Flag of ${country.name.common}`}
                                      className="h-6 w-auto"
                                    />
                                  )}
                                </TableCell>
                                <TableCell className="font-medium">
                                  {country.name.common}
                                </TableCell>
                                <TableCell>{country.region}</TableCell>
                                <TableCell className="text-right">
                                  {formatNumber(country.population)}
                                </TableCell>
                                <TableCell className="text-right">
                                  {formatNumber(country.area)}
                                </TableCell>
                                <TableCell>
                                  {country.capital ? country.capital[0] : "N/A"}
                                </TableCell>
                              </TableRow>
                            ))
                          )}
                        </TableBody>
                      </Table>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
            <CardFooter>
              <div className="w-full">
                <Tabs defaultValue="stats">
                  <TabsList className="w-full">
                    <TabsTrigger value="stats" className="flex-1">
                      <BarChart4 className="mr-2 h-4 w-4" />
                      Statistics
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value="stats" className="pt-4">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-center">
                      <Card>
                        <CardHeader className="py-3 px-3 md:px-5">
                          <CardTitle className="text-sm font-medium text-muted-foreground">
                            Total Countries
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="py-0 px-3 md:px-5">
                          <div className="text-base sm:text-xl md:text-xl font-bold">
                            {stats.totalCountries}
                          </div>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardHeader className="py-3 px-3 md:px-5">
                          <CardTitle className="text-sm font-medium text-muted-foreground">
                            Avg. Population
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="py-0 px-3 md:px-5">
                          <div className="text-base sm:text-xl md:text-xl font-bold">
                            {formatNumber(stats.averagePopulation)}
                          </div>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardHeader className="py-3 px-3 md:px-5">
                          <CardTitle className="text-sm font-medium text-muted-foreground">
                            Largest Country
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="py-0 px-3 md:px-5">
                          <div className="text-base sm:text-xl md:text-xl font-bold">
                            {stats.largestCountry}
                          </div>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardHeader className="py-3 px-3 md:px-5">
                          <CardTitle className="text-sm font-medium text-muted-foreground">
                            Smallest Country
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="py-0 px-3 md:px-5">
                          <div className="text-base sm:text-xl md:text-xl font-bold">
                            {stats.smallestCountry}
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
