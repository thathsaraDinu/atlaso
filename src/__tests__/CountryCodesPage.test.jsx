import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import CountriesService from "@/services/countriesService";
import CountrySearchByCodes from "@/pages/codes";

// Mock the CountriesService
vi.mock("@/services/countriesService", () => ({
  default: {
    getCountriesByCodes: vi.fn(),
  },
}));

// Mock the CountryCardGrid component
vi.mock("@/components/CountryCardGrid", () => ({
  default: ({ countries, loading, error }) => (
    <div>
      {loading && <div data-testid="loading">Loading...</div>}
      {error && <div data-testid="error">{error}</div>}
      {countries.map((country) => (
        <div key={country.cca2} data-testid={`country-${country.cca2}`}>
          {country.name.common}
        </div>
      ))}
    </div>
  ),
}));

describe("CountrySearchByCodes", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders the component correctly", () => {
    render(<CountrySearchByCodes />);

    expect(screen.getByText("Country Code Explorer")).toBeInTheDocument();
    expect(
      screen.getByText(/Explore countries using their two-letter country codes/)
    ).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText("Enter country code (e.g., us, ca, gb)")
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Add/i })).toBeInTheDocument();
  });

  it("displays popular country codes", () => {
    render(<CountrySearchByCodes />);

    const popularCountries = [
      "US - United States",
      "GB - United Kingdom",
      "CA - Canada",
      "AU - Australia",
      "JP - Japan",
      "DE - Germany",
      "FR - France",
      "BR - Brazil",
      "IN - India",
    ];

    popularCountries.forEach((country) => {
      expect(screen.getByText(country)).toBeInTheDocument();
    });
  });

  it("displays loading state while fetching countries", async () => {
    CountriesService.getCountriesByCodes.mockImplementation(
      () => new Promise(() => {})
    );

    render(<CountrySearchByCodes />);

    const input = screen.getByPlaceholderText(
      "Enter country code (e.g., us, ca, gb)"
    );
    const addButton = screen.getByRole("button", { name: /Add/i });

    fireEvent.change(input, { target: { value: "us" } });
    fireEvent.click(addButton);

    expect(screen.getByTestId("loading")).toBeInTheDocument();
  });

  it("displays error message when fetch fails", async () => {
    CountriesService.getCountriesByCodes.mockRejectedValue(
      new Error("Network Error")
    );

    render(<CountrySearchByCodes />);

    const input = screen.getByPlaceholderText(
      "Enter country code (e.g., us, ca, gb)"
    );
    const addButton = screen.getByRole("button", { name: /Add/i });

    fireEvent.change(input, { target: { value: "us" } });
    fireEvent.click(addButton);

    await waitFor(() => {
      expect(screen.getByTestId("error")).toHaveTextContent(
        "Error fetching countries: Error: Network Error"
      );
    });
  });
});
