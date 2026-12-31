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
