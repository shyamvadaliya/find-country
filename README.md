## Install

```
$ npm install find-country
```

## Usage
### Country
```
const findCountry = require('find-country');

// If Get All Country that Call below method
findCountry.getAll();

// If pass country name and get specific Country that Call below method
findCountry.getCountryName('India');

// If pass country code and get specific Country that Call below method
findCountry.getCountryCode('IN');

// If pass currency code and get specific Country that Call below method
findCountry.getCountryCurrency('INR');

output return a country array
    "name": "India",
    "code": "IN",
    "id": 103,
    "phone": 91,
    "symbol": "₹",
    "capital": "New Delhi",
    "currency": "INR",
    "continent": "Asia",
    "continent_code": "AS",
    "alpha_3": "IND"
```

## ESM

The package works from both module systems and ships no build step:

```js
// CommonJS
const findCountry = require('find-country');

// ESM — named exports or a default import
import { getCountryName } from 'find-country';
import findCountry from 'find-country';
```

Both entry points share one module instance, so they return the same arrays.

The raw data file is also available as an explicit subpath, for callers that
want it without going through the lookup functions:

```js
const countries = require('find-country/assets/country.json');
```

Other deep paths (`find-country/index.js` and the like) no longer resolve as of
3.0.0, which added an `exports` map.

## TypeScript

Type declarations are bundled (`index.d.ts`); there is nothing to install from
DefinitelyTyped. The four lookup functions accept `string | undefined | null`
and return `Country[]`, so a possibly-missing value can be passed straight in:

```ts
import { getCountryCode, type Country } from 'find-country';

const matches: Country[] = getCountryCode(process.env.COUNTRY); // string | undefined
```

## Supported Node versions

Node 18 or newer. The library itself is plain CommonJS with no dependencies;
CI runs the test suite on Node 18, 20, 22, 24 and 26.

## Data

Country records follow ISO 3166-1 (names, alpha-2 and alpha-3 codes) and
ISO 4217 (currency codes). A few territories have no capital or no universal
currency; those fields are an empty string rather than a guessed value, and the
key is always present.

`getCountryName` also accepts former and alternate names, so lookups written
against older releases keep working:

```
findCountry.getCountryName('Turkey');         // -> Türkiye
findCountry.getCountryName('Czech Republic'); // -> Czechia
findCountry.getCountryName('Swaziland');      // -> Eswatini
```

Codes that ISO 3166-1 has withdrawn are not listed: `AN` (Netherlands Antilles,
dissolved 2010) and `CS` (Serbia and Montenegro, dissolved 2006) were removed
in 2.0.0.
