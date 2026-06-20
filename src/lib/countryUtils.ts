export const COUNTRY_CODES: Record<string, string> = {
  "Egypt": "eg", "UAE": "ae", "UK": "gb", "USA": "us",
  "Japan": "jp", "France": "fr", "Germany": "de", "Singapore": "sg",
  "Saudi Arabia": "sa", "Turkey": "tr", "Spain": "es", "Netherlands": "nl",
  "Italy": "it", "Austria": "at", "Czech Republic": "cz", "Poland": "pl",
  "Sweden": "se", "Norway": "no", "Denmark": "dk", "Finland": "fi",
  "Greece": "gr", "Portugal": "pt", "Belgium": "be", "Switzerland": "ch",
  "Russia": "ru", "Nigeria": "ng", "Kenya": "ke", "South Africa": "za",
  "Morocco": "ma", "Tunisia": "tn", "Lebanon": "lb", "Jordan": "jo",
  "Kuwait": "kw", "Qatar": "qa", "Oman": "om", "Pakistan": "pk",
  "India": "in", "Thailand": "th", "Indonesia": "id", "Malaysia": "my",
  "Philippines": "ph", "Vietnam": "vn", "South Korea": "kr", "China": "cn",
  "Hong Kong": "hk", "Taiwan": "tw", "Brazil": "br", "Argentina": "ar",
  "Chile": "cl", "Colombia": "co", "Peru": "pe", "Mexico": "mx",
  "Canada": "ca", "Australia": "au", "New Zealand": "nz",
};

export function getCountryCode(country: string): string {
  return COUNTRY_CODES[country] || "un";
}

export function getFlagUrl(country: string, size: "w40" | "w80" = "w40"): string {
  return `https://flagcdn.com/${size}/${getCountryCode(country)}.png`;
}