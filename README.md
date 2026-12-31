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
