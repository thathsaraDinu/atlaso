import { Badge } from "@/components/ui/badge";
import { LanguagesIcon } from "lucide-react";
import { MessageSquare } from "lucide-react";
import { Globe } from "lucide-react";
import { Book } from "lucide-react";

export default function LanguagesPage() {
  return (
    <div className="space-y-6 md:space-y-12">
      <div className="relative overflow-hidden  -m-4 mb-6  h-[80vh] md:h-[60vh] grid place-items-center">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div
            className="absolute top-20 right-[15%] animate-pulse"
            style={{ animationDelay: "1s" }}
          >
            <Book className="h-12 w-12 text-primary" />
          </div>
          <div
            className="absolute bottom-10 left-[20%] animate-pulse"
            style={{ animationDelay: "1.5s" }}
          >
            <MessageSquare className="h-14 w-14 text-primary" />
          </div>
          <div
            className="absolute bottom-20 right-[25%] animate-pulse"
            style={{ animationDelay: "0.7s" }}
          >
            <Globe className="h-10 w-10 text-primary" />
          </div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-4 leading-[2] bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-indigo-600 dark:from-blue-300 dark:to-teal-200">
              Language Explorer
            </h1>

            <div className="flex items-center justify-center flex-wrap gap-2 mb-6">
              <Badge
                variant="outline"
                className="text-sm py-1 border-primary/30"
              >
                <LanguagesIcon className="h-3.5 w-3.5 mr-1" />
                ISO 639
              </Badge>
              <Badge
                variant="outline"
                className="text-sm py-1 border-primary/30"
              >
                <Book className="h-3.5 w-3.5 mr-1" />
                Language Codes
              </Badge>
              <Badge
                variant="outline"
                className="text-sm py-1 border-primary/30"
              >
                <Globe className="h-3.5 w-3.5 mr-1" />
                Global Languages
              </Badge>
            </div>

            <p className="text-xl mb-2 max-w-2xl mx-auto">
              Discover languages from around the world
            </p>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Search by language codes like{" "}
              <span className="font-semibold">en</span> for English,
              <span className="font-semibold"> es</span> for Spanish, or
              <span className="font-semibold"> fr</span> for French to explore
              linguistic diversity.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
