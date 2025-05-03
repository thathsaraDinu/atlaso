import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import CountriesService from "@/services/countriesService";
import LanguagesPage from "@/pages/languages-page";

// Mock CountriesService
vi.mock("@/services/countriesService", () => ({
  default: {
    getCountriesByLanguage: vi.fn(),
  },
}));

describe("LanguagesPage", () => {
  const mockCountries = [
    { name: { common: "United Kingdom" }, cca2: "GB", flags: { svg: "url" } },
    { name: { common: "United States" }, cca2: "US", flags: { svg: "url" } },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders hero section and search input", () => {
    render(<LanguagesPage />);
    expect(screen.getByText("Language Explorer")).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText("Search for a language...")
    ).toBeInTheDocument();
  });

  it("performs search on submit", async () => {
    CountriesService.getCountriesByLanguage.mockResolvedValueOnce(
      mockCountries
    );

    render(<LanguagesPage />);
    fireEvent.change(screen.getByPlaceholderText("Search for a language..."), {
      target: { value: "english" },
    });

    fireEvent.click(screen.getByRole("button"));

    await waitFor(() =>
      expect(CountriesService.getCountriesByLanguage).toHaveBeenCalledWith(
        "english"
      )
    );

    expect(await screen.findByText(/united kingdom/i)).toBeInTheDocument();
  });

  it("searches when badge is clicked", async () => {
    CountriesService.getCountriesByLanguage.mockResolvedValueOnce(
      mockCountries
    );

    render(<LanguagesPage />);
    fireEvent.click(screen.getByText("English"));

    await waitFor(() =>
      expect(CountriesService.getCountriesByLanguage).toHaveBeenCalledWith(
        "english"
      )
    );

    expect(await screen.findByText(/united states/i)).toBeInTheDocument();
  });

  it("shows no countries if 'Not Found' error returned", async () => {
    CountriesService.getCountriesByLanguage.mockRejectedValueOnce("Not Found");

    render(<LanguagesPage />);
    fireEvent.click(screen.getByText("German"));

    await waitFor(() => {
      expect(screen.queryByText("United Kingdom")).not.toBeInTheDocument();
    });
  });

  it("shows error message on unknown error", async () => {
    CountriesService.getCountriesByLanguage.mockRejectedValueOnce(
      "Server Down"
    );

    render(<LanguagesPage />);
    fireEvent.click(screen.getByText("French"));

    await waitFor(() => {
      expect(screen.getByText(/Error fetching countries/i)).toBeInTheDocument();
    });
  });

  it("doesn't search on empty input", () => {
    render(<LanguagesPage />);
    fireEvent.change(screen.getByPlaceholderText("Search for a language..."), {
      target: { value: "   " },
    });
    fireEvent.click(screen.getByRole("button"));

    expect(CountriesService.getCountriesByLanguage).not.toHaveBeenCalled();
  });
});
