'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const findCountry = require('../index.js');

test('package loads and exposes its public API', () => {
    assert.equal(typeof findCountry.getAll, 'function');
    assert.equal(typeof findCountry.getCountryName, 'function');
    assert.equal(typeof findCountry.getCountryCode, 'function');
    assert.equal(typeof findCountry.getCountryCurrency, 'function');
});

test('getAll returns the full country list', () => {
    const all = findCountry.getAll();

    assert.ok(Array.isArray(all));
    assert.ok(all.length > 200, `expected 200+ countries, got ${all.length}`);
});

test('every record has the documented shape', () => {
    const fields = [
        'name',
        'code',
        'id',
        'phone',
        'symbol',
        'capital',
        'currency',
        'continent',
        'continent_code',
        'alpha_3'
    ];

    for (const country of findCountry.getAll()) {
        for (const field of fields) {
            assert.ok(
                Object.prototype.hasOwnProperty.call(country, field),
                `${country.name} is missing "${field}"`
            );
        }
    }
});

test('country codes are unique', () => {
    const codes = findCountry.getAll().map((country) => country.code);

    assert.equal(new Set(codes).size, codes.length);
});

test('alpha_3 codes are unique', () => {
    const alpha3 = findCountry.getAll().map((country) => country.alpha_3);

    assert.equal(new Set(alpha3).size, alpha3.length);
});

test('getCountryName finds a country by name', () => {
    const result = findCountry.getCountryName('India');

    assert.equal(result.length, 1);
    assert.equal(result[0].code, 'IN');
    assert.equal(result[0].capital, 'New Delhi');
});

test('getCountryName is case insensitive', () => {
    assert.deepEqual(
        findCountry.getCountryName('india'),
        findCountry.getCountryName('INDIA')
    );
});

test('getCountryName returns an empty array for no match', () => {
    assert.deepEqual(findCountry.getCountryName('Atlantis'), []);
});

test('getCountryName returns an empty array for falsy input', () => {
    assert.deepEqual(findCountry.getCountryName(), []);
    assert.deepEqual(findCountry.getCountryName(''), []);
    assert.deepEqual(findCountry.getCountryName(null), []);
});

test('getCountryCode finds a country by ISO 3166-1 alpha-2 code', () => {
    const result = findCountry.getCountryCode('IN');

    assert.equal(result.length, 1);
    assert.equal(result[0].name, 'India');
});

test('getCountryCode is case insensitive', () => {
    assert.deepEqual(
        findCountry.getCountryCode('in'),
        findCountry.getCountryCode('IN')
    );
});

test('getCountryCode returns an empty array for no match', () => {
    assert.deepEqual(findCountry.getCountryCode('ZZ'), []);
});

test('getCountryCode returns an empty array for falsy input', () => {
    assert.deepEqual(findCountry.getCountryCode(), []);
    assert.deepEqual(findCountry.getCountryCode(''), []);
});

test('getCountryCurrency finds every country using a currency', () => {
    const result = findCountry.getCountryCurrency('INR');
    const names = result.map((country) => country.name);

    assert.ok(names.includes('India'));

    for (const country of result) {
        assert.equal(country.currency, 'INR');
    }
});

test('getCountryCurrency returns multiple countries for a shared currency', () => {
    const result = findCountry.getCountryCurrency('EUR');

    assert.ok(result.length > 1);
});

test('getCountryCurrency is case insensitive', () => {
    assert.deepEqual(
        findCountry.getCountryCurrency('inr'),
        findCountry.getCountryCurrency('INR')
    );
});

test('getCountryCurrency returns an empty array for no match', () => {
    assert.deepEqual(findCountry.getCountryCurrency('ZZZ'), []);
});

test('getCountryCurrency returns an empty array for falsy input', () => {
    assert.deepEqual(findCountry.getCountryCurrency(), []);
    assert.deepEqual(findCountry.getCountryCurrency(''), []);
});

// --- data integrity -------------------------------------------------------
// These guard against the dataset going stale again: they fail on retired
// codes, malformed values and names that ISO 3166-1 has superseded.

test('every code is a well-formed ISO 3166-1 alpha-2 code', () => {
    for (const country of findCountry.getAll()) {
        assert.match(
            country.code,
            /^[A-Z]{2}$/,
            `${country.name} has a malformed code "${country.code}"`
        );
    }
});

test('every alpha_3 is a well-formed ISO 3166-1 alpha-3 code', () => {
    for (const country of findCountry.getAll()) {
        assert.match(
            country.alpha_3,
            /^[A-Z]{3}$/,
            `${country.name} has a malformed alpha_3 "${country.alpha_3}"`
        );
    }
});

test('every non-empty currency is a well-formed ISO 4217 code', () => {
    for (const country of findCountry.getAll()) {
        if (country.currency === '') {
            continue;
        }

        assert.match(
            country.currency,
            /^[A-Z]{3}$/,
            `${country.name} has a malformed currency "${country.currency}"`
        );
    }
});

test('currency is always a string, empty only where none is universal', () => {
    // ISO 4217 lists "no universal currency" for these territories.
    const noUniversalCurrency = ['AQ', 'GS', 'PS'];

    for (const country of findCountry.getAll()) {
        assert.equal(
            typeof country.currency,
            'string',
            `${country.name} has a non-string currency`
        );

        if (country.currency === '') {
            assert.ok(
                noUniversalCurrency.includes(country.code),
                `${country.name} has an unexplained empty currency`
            );
        }
    }
});

test('phone is always a number', () => {
    for (const country of findCountry.getAll()) {
        assert.equal(
            typeof country.phone,
            'number',
            `${country.name} has a non-numeric phone "${country.phone}"`
        );
        assert.ok(
            Number.isInteger(country.phone) && country.phone > 0,
            `${country.name} has an implausible phone "${country.phone}"`
        );
    }
});

test('continent_code is drawn from the known set', () => {
    const continentCodes = ['AF', 'AN', 'AS', 'EU', 'NA', 'OC', 'SA'];

    for (const country of findCountry.getAll()) {
        assert.ok(
            continentCodes.includes(country.continent_code),
            `${country.name} has an unknown continent_code "${country.continent_code}"`
        );
    }
});

test('continent and continent_code agree', () => {
    const continents = {
        AF: 'Africa',
        AN: 'Antarctica',
        AS: 'Asia',
        EU: 'Europe',
        NA: 'North America',
        OC: 'Oceania',
        SA: 'South America'
    };

    for (const country of findCountry.getAll()) {
        assert.equal(
            country.continent,
            continents[country.continent_code],
            `${country.name} has continent "${country.continent}" for code "${country.continent_code}"`
        );
    }
});

test('no record carries a name ISO 3166-1 has superseded', () => {
    const superseded = [
        'Turkey',
        'Swaziland',
        'Macedonia, the Former Yugoslav Republic of',
        'Czech Republic',
        'Cape Verde',
        'Libyan Arab Jamahiriya',
        'Palestinian Territory, Occupied',
        'Netherlands Antilles',
        'Serbia and Montenegro',
        'Zaire',
        'Burma'
    ].map((name) => name.toLocaleLowerCase());

    for (const country of findCountry.getAll()) {
        assert.ok(
            !superseded.includes(country.name.toLocaleLowerCase()),
            `${country.name} is a superseded name`
        );
    }
});

test('no record carries a retired ISO 3166-1 code', () => {
    // Codes removed from ISO 3166-1; kept here so they cannot creep back in.
    const retired = ['AN', 'CS', 'YU', 'ZR', 'BU', 'TP', 'SU', 'DD'];
    const codes = findCountry.getAll().map((country) => country.code);

    for (const code of retired) {
        assert.ok(!codes.includes(code), `retired code ${code} is still listed`);
    }
});

test('no record carries a retired ISO 4217 currency code', () => {
    // Replaced by redenomination or by a currency union.
    const retired = [
        'HRK', // Croatia -> EUR (2023)
        'BGN', // Bulgaria -> EUR (2026)
        'VEF', // Venezuela -> VES (2018)
        'MRO', // Mauritania -> MRU (2018)
        'STD', // Sao Tome and Principe -> STN (2018)
        'SLL', // Sierra Leone -> SLE (2022)
        'ZWL', // Zimbabwe -> ZWG (2024)
        'ANG', // Curacao / Sint Maarten -> XCG (2025)
        'AAD', // never an ISO 4217 code
        'CUC', // Cuba, abolished 2021
        'LTL',
        'LVL',
        'EEK',
        'SKK',
        'CYP',
        'MTL',
        'ZMK',
        'BYR'
    ];

    for (const country of findCountry.getAll()) {
        assert.ok(
            !retired.includes(country.currency),
            `${country.name} still uses retired currency ${country.currency}`
        );
    }
});

test('ids are unique', () => {
    const ids = findCountry.getAll().map((country) => country.id);

    assert.equal(new Set(ids).size, ids.length);

    for (const country of findCountry.getAll()) {
        assert.ok(
            Number.isInteger(country.id) && country.id > 0,
            `${country.name} has an implausible id "${country.id}"`
        );
    }
});

test('name, capital and symbol are always strings', () => {
    for (const country of findCountry.getAll()) {
        for (const field of ['name', 'capital', 'symbol', 'continent']) {
            assert.equal(
                typeof country[field],
                'string',
                `${country.name} has a non-string ${field}`
            );
        }

        assert.ok(country.name.length > 0, 'a record has an empty name');
    }
});

test('names are unique', () => {
    const names = findCountry.getAll().map((country) => country.name.toLocaleLowerCase());

    assert.equal(new Set(names).size, names.length);
});

// --- spot checks on the refreshed values ----------------------------------

test('current names and currencies are in place', () => {
    const expected = {
        TR: { name: 'Türkiye', currency: 'TRY' },
        SZ: { name: 'Eswatini', currency: 'SZL' },
        MK: { name: 'North Macedonia', currency: 'MKD' },
        CZ: { name: 'Czechia', currency: 'CZK' },
        HR: { name: 'Croatia', currency: 'EUR' },
        BG: { name: 'Bulgaria', currency: 'EUR' },
        VE: { name: 'Venezuela', currency: 'VES' },
        ZW: { name: 'Zimbabwe', currency: 'ZWG' },
        CW: { name: 'Curaçao', currency: 'XCG' },
        SX: { name: 'Sint Maarten (Dutch part)', currency: 'XCG' },
        MR: { name: 'Mauritania', currency: 'MRU' },
        ST: { name: 'Sao Tome and Principe', currency: 'STN' },
        SL: { name: 'Sierra Leone', currency: 'SLE' }
    };

    for (const [code, want] of Object.entries(expected)) {
        const result = findCountry.getCountryCode(code);

        assert.equal(result.length, 1, `${code} is missing`);
        assert.equal(result[0].name, want.name);
        assert.equal(result[0].currency, want.currency);
    }
});

test('corrected calling codes and capitals are in place', () => {
    assert.equal(findCountry.getCountryCode('CD')[0].phone, 243);
    assert.equal(findCountry.getCountryCode('WS')[0].phone, 685);
    assert.equal(findCountry.getCountryCode('TM')[0].phone, 993);
    assert.equal(findCountry.getCountryCode('RO')[0].alpha_3, 'ROU');
    assert.equal(findCountry.getCountryCode('UA')[0].capital, 'Kyiv');
    assert.equal(findCountry.getCountryCode('BI')[0].capital, 'Gitega');
    assert.equal(findCountry.getCountryCode('GQ')[0].capital, 'Ciudad de la Paz');
});

// --- former-name fallback -------------------------------------------------

test('getCountryName still resolves superseded names', () => {
    const aliases = {
        Turkey: 'TR',
        Swaziland: 'SZ',
        'Czech Republic': 'CZ',
        'Macedonia, the Former Yugoslav Republic of': 'MK',
        'Cape Verde': 'CV',
        'Libyan Arab Jamahiriya': 'LY',
        'Palestinian Territory, Occupied': 'PS',
        'Aland Islands': 'AX',
        "Cote d'Ivoire": 'CI',
        Curacao: 'CW',
        Reunion: 'RE',
        'Saint Barthelemy': 'BL',
        'St Martin': 'SX'
    };

    for (const [alias, code] of Object.entries(aliases)) {
        const result = findCountry.getCountryName(alias);

        assert.equal(result.length, 1, `alias "${alias}" resolved to ${result.length} records`);
        assert.equal(result[0].code, code, `alias "${alias}" resolved to ${result[0].code}`);
    }
});

test('the former-name fallback is case insensitive', () => {
    assert.deepEqual(
        findCountry.getCountryName('turkey'),
        findCountry.getCountryName('TURKEY')
    );
    assert.deepEqual(
        findCountry.getCountryName('Turkey'),
        findCountry.getCountryName('Türkiye')
    );
});

test('canonical names take precedence over the alias map', () => {
    // "Saint Martin" is a record of its own (MF) and must not be redirected
    // to Sint Maarten (SX).
    const result = findCountry.getCountryName('Saint Martin');

    assert.equal(result.length, 1);
    assert.equal(result[0].code, 'MF');
});

test('every alias resolves to exactly one existing record', () => {
    // A typo in the alias map would otherwise fail silently.
    const names = new Set(findCountry.getAll().map((country) => country.name));
    const aliases = [
        'turkey', 'turkiye', 'swaziland', 'macedonia', 'czech republic',
        'cape verde', 'libyan arab jamahiriya', 'palestine', 'aland islands',
        "cote d'ivoire", 'ivory coast', 'curacao', 'reunion',
        'saint barthelemy', 'st martin', 'sint maarten', 'burma'
    ];

    for (const alias of aliases) {
        const result = findCountry.getCountryName(alias);

        assert.equal(result.length, 1, `alias "${alias}" resolved to ${result.length} records`);
        assert.ok(names.has(result[0].name));
    }
});

test('dissolved entities are no longer listed', () => {
    assert.deepEqual(findCountry.getCountryCode('AN'), []);
    assert.deepEqual(findCountry.getCountryCode('CS'), []);
    assert.deepEqual(findCountry.getCountryName('Netherlands Antilles'), []);
    assert.deepEqual(findCountry.getCountryName('Serbia and Montenegro'), []);
});
