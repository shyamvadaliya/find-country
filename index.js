"use strict";

const countryJSON = require('./assets/country.json');

/**
 * Former and alternate country names mapped to the `name` currently in
 * assets/country.json. Lookups are resolved through this map only when an
 * exact (case-insensitive) match on `name` finds nothing, so canonical names
 * always win. Keys must be lowercase.
 *
 * This keeps calls such as getCountryName('Turkey') working after the data
 * was updated to the current ISO 3166-1 names.
 */
const NAME_ALIASES = {
    // superseded ISO 3166-1 names
    'turkey': 'Türkiye',
    'swaziland': 'Eswatini',
    'macedonia': 'North Macedonia',
    'macedonia, the former yugoslav republic of': 'North Macedonia',
    'czech republic': 'Czechia',
    'cape verde': 'Cabo Verde',
    'libyan arab jamahiriya': 'Libya',
    'palestinian territory, occupied': 'Palestine, State of',
    'palestine': 'Palestine, State of',
    // ASCII spellings of names that carry diacritics
    'turkiye': 'Türkiye',
    'aland islands': 'Åland Islands',
    "cote d'ivoire": "Côte d'Ivoire",
    'ivory coast': "Côte d'Ivoire",
    'curacao': 'Curaçao',
    'reunion': 'Réunion',
    'saint barthelemy': 'Saint Barthélemy',
    // SX was previously published under the French side's name
    'st martin': 'Sint Maarten (Dutch part)',
    'sint maarten': 'Sint Maarten (Dutch part)',
    // other names in common use
    'burma': 'Myanmar'
};

function getAll() {
    return countryJSON;
}

function getCountryName(name) {
    if (!name) {
        return [];
    } else {
        let newArray = countryJSON.filter(function (el) {
            return el.name.toLocaleLowerCase() === name.toLocaleLowerCase()
        });
        if (newArray.length === 0) {
            let alias = NAME_ALIASES[name.toLocaleLowerCase()];
            if (alias) {
                newArray = countryJSON.filter(function (el) {
                    return el.name === alias
                });
            }
        }
        return newArray;
    }
}


function getCountryCode(code) {
    if (!code) {
        return [];
    } else {
        let newArray = countryJSON.filter(function (el) {
            return el.code.toLocaleLowerCase() === code.toLocaleLowerCase()
        });
        return newArray;
    }
}


function getCountryCurrency(currency) {
    if (!currency) {
        return [];
    } else {
        let newArray = countryJSON.filter(function (el) {
            return el.currency.toLocaleLowerCase() === currency.toLocaleLowerCase()
        });
        return newArray;
    }
}

module.exports.getAll = getAll;
module.exports.getCountryName = getCountryName;
module.exports.getCountryCode = getCountryCode;
module.exports.getCountryCurrency = getCountryCurrency;
