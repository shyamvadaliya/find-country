/**
 * A single country record, exactly as stored in `assets/country.json`.
 *
 * Every key is always present. A few territories have no capital or no
 * universal currency under ISO 4217; those fields hold an empty string
 * rather than a guessed value.
 */
export interface Country {
    /** ISO 3166-1 short name, e.g. `"India"`, `"Türkiye"`. */
    name: string;
    /** ISO 3166-1 alpha-2 code, e.g. `"IN"`. */
    code: string;
    /** Stable record id. Not contiguous: ids of removed records are not reused. */
    id: number;
    /** ITU country calling code, without a leading `+`, e.g. `91`. */
    phone: number;
    /** Currency symbol, e.g. `"₹"`. Empty string when there is none. */
    symbol: string;
    /** Capital city. Empty string when the territory has none. */
    capital: string;
    /** ISO 4217 alphabetic currency code, e.g. `"INR"`. Empty string when there is no universal currency. */
    currency: string;
    /** Continent name, e.g. `"Asia"`. */
    continent: string;
    /** Two-letter continent code, e.g. `"AS"`. */
    continent_code: string;
    /** ISO 3166-1 alpha-3 code, e.g. `"IND"`. */
    alpha_3: string;
}

/**
 * Every country record.
 *
 * Returns the module's own array, not a copy: mutating it mutates the data
 * seen by every other caller in the process.
 */
export declare function getAll(): Country[];

/**
 * Finds countries by `name`, case-insensitively. Former and alternate names
 * (`"Turkey"`, `"Czech Republic"`, `"Swaziland"`, …) resolve to the current
 * ISO 3166-1 name.
 *
 * Returns `[]` for no match and for falsy input.
 */
export declare function getCountryName(name?: string | null): Country[];

/**
 * Finds countries by ISO 3166-1 alpha-2 `code`, case-insensitively.
 *
 * Returns `[]` for no match and for falsy input.
 */
export declare function getCountryCode(code?: string | null): Country[];

/**
 * Finds countries by ISO 4217 `currency` code, case-insensitively.
 *
 * Returns `[]` for no match and for falsy input.
 */
export declare function getCountryCurrency(currency?: string | null): Country[];
