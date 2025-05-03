// __tests__/CurrencyPage.test.jsx

import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import CountriesService from "@/services/countriesService";
import CurrencyPage from "@/pages/currency-page";

// Mock CountriesService
vi.mock("@/services/countriesService", () => ({
  default: {
    getCountriesByCurrency: vi.fn(),
  },
}));

describe("CurrencyPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("renders input and heading", () => {
    render(<CurrencyPage />);
    expect(
      screen.getByPlaceholderText("Search for a language...")
    ).toBeInTheDocument();
    expect(screen.getByText("Currency Explorer")).toBeInTheDocument();
  });

  test("shows loading and fetches countries successfully", async () => {
    const mockCountries = [
      {
        name: { common: "United States" },
        currencies: { USD: {} },
        flags: { png: "" },
      },
    ];

    CountriesService.getCountriesByCurrency.mockResolvedValueOnce(
      mockCountries
    );

    render(<CurrencyPage />);
    const input = screen.getByPlaceholderText("Search for a language...");
    fireEvent.change(input, { target: { value: "usd" } });

    fireEvent.submit(input.closest("form"));

    expect(CountriesService.getCountriesByCurrency).toHaveBeenCalledWith("usd");

    expect(await screen.findByText(/united states/i)).toBeInTheDocument();
  });

  test("shows 'No countries found' if currency is not found", async () => {
    CountriesService.getCountriesByCurrency.mockRejectedValueOnce("Not Found");

    render(<CurrencyPage />);
    const input = screen.getByPlaceholderText("Search for a language...");
    fireEvent.change(input, { target: { value: "xyz" } });

    fireEvent.submit(input.closest("form"));

    await waitFor(() => {
      expect(screen.getByText("No countries found")).toBeInTheDocument();
    });
  });

  test("shows error message on unexpected error", async () => {
    CountriesService.getCountriesByCurrency.mockRejectedValueOnce(
      "Server Error"
    );

    render(<CurrencyPage />);
    const input = screen.getByPlaceholderText("Search for a language...");
    fireEvent.change(input, { target: { value: "eur" } });

    fireEvent.submit(input.closest("form"));

    await waitFor(() => {
      expect(
        screen.getByText(/Error fetching countries: Server Error/)
      ).toBeInTheDocument();
    });
  });

  test("does not call API if input is empty", () => {
    render(<CurrencyPage />);
    const input = screen.getByPlaceholderText("Search for a language...");
    fireEvent.change(input, { target: { value: "   " } });

    fireEvent.submit(input.closest("form"));

    expect(CountriesService.getCountriesByCurrency).not.toHaveBeenCalled();
  });
});
