// ESM wrapper over the CommonJS implementation in index.js.
//
// The library stays a single CommonJS file so that `require()` keeps working
// unchanged; this file only re-exports it under named bindings so that
// `import { getCountryName } from 'find-country'` works too. Both entry points
// share one module instance and therefore one copy of the country data.

import findCountry from './index.js';

export const getAll = findCountry.getAll;
export const getCountryName = findCountry.getCountryName;
export const getCountryCode = findCountry.getCountryCode;
export const getCountryCurrency = findCountry.getCountryCurrency;

export default findCountry;
