import { CountryList } from "@/components/CountryListHome";
import { Hero } from "@/components/Hero";

export default function AuthHome() {
  return (
    <div className="space-y-6 md:space-y-12 mb-20">
      <Hero />
      <CountryList />
    </div>
  );
}
