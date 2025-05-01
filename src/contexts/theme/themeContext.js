import { createContext } from "react";
import { initialState } from "./themeConstants";

export const ThemeProviderContext = createContext(initialState);
