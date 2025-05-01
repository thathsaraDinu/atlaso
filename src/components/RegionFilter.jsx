import { Check, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { regionEmoji } from "@/lib/utils";
import { useState } from "react";

const regions = [
  { value: "", label: "All Regions" },
  { value: "Africa", label: "Africa" },
  { value: "Americas", label: "Americas" },
  { value: "Antarctic", label: "Antarctic" },
  { value: "Asia", label: "Asia" },
  { value: "Europe", label: "Europe" },
  { value: "Oceania", label: "Oceania" },
];

export function RegionFilter({selectedRegion, setSelectedRegion}) {

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="w-[180px] justify-start">
          <Globe className="mr-2 h-4 w-4" />
          {selectedRegion
            ? `${regionEmoji[selectedRegion]} ${selectedRegion}`
            : "All Regions"}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-[180px]">
        <DropdownMenuLabel>Filter by Region</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup
          value={selectedRegion}
          onValueChange={setSelectedRegion}
        >
          {regions.map((region) => (
            <DropdownMenuRadioItem key={region.value} value={region.value}>
              {region.value ? regionEmoji[region.value] : "🌎"} {region.label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
