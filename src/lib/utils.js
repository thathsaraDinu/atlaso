import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function formatNumber(num) {
  return new Intl.NumberFormat().format(num);
}

export function formatArea(area) {
  if (!area) return "N/A";
  return `${formatNumber(area)} km²`;
}

export function formatPopulation(population) {
  return formatNumber(population);
}

export const regionColors = {
  Africa: "bg-amber-500",
  Americas: "bg-emerald-500",
  Antarctic: "bg-sky-300",
  Asia: "bg-red-500",
  Europe: "bg-blue-500",
  Oceania: "bg-purple-500",
};

export const regionEmoji = {
  Africa: "🌍",
  Americas: "🌎",
  Antarctic: "🧊",
  Asia: "🌏",
  Europe: "🇪🇺",
  Oceania: "🏝️",
};

export function getCountryEmojiFlag(countryCode) {
  if (!countryCode) return "🏳️";

  const codePoints = countryCode
    .toUpperCase()
    .split("")
    .map((char) => 127397 + char.charCodeAt(0));

  return String.fromCodePoint(...codePoints);
}
