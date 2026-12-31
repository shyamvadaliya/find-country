// Loads the package through both entry points and asserts they agree.
//
// The relative specifiers here exercise the files themselves. The `exports`
// map (which is what makes `import 'find-country'` resolve to index.mjs for a
// consumer) is verified separately by installing a packed tarball.

import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

import findCountryDefault, {
    getAll,
    getCountryName,
    getCountryCode,
    getCountryCurrency
} from '../index.mjs';

const require = createRequire(import.meta.url);
const cjs = require('../index.js');

test('ESM exposes the public API as named exports', () => {
    assert.equal(typeof getAll, 'function');
    assert.equal(typeof getCountryName, 'function');
    assert.equal(typeof getCountryCode, 'function');
    assert.equal(typeof getCountryCurrency, 'function');
});

test('ESM default export carries the same four functions', () => {
    assert.equal(typeof findCountryDefault.getAll, 'function');
    assert.equal(typeof findCountryDefault.getCountryName, 'function');
    assert.equal(typeof findCountryDefault.getCountryCode, 'function');
    assert.equal(typeof findCountryDefault.getCountryCurrency, 'function');
});

test('named exports are the very same functions as the CommonJS ones', () => {
    assert.equal(getAll, cjs.getAll);
    assert.equal(getCountryName, cjs.getCountryName);
    assert.equal(getCountryCode, cjs.getCountryCode);
    assert.equal(getCountryCurrency, cjs.getCountryCurrency);
});

test('both entry points return the same data', () => {
    assert.deepEqual(getAll(), cjs.getAll());
    assert.equal(getAll().length, cjs.getAll().length);

    assert.deepEqual(getCountryName('India'), cjs.getCountryName('India'));
    assert.deepEqual(getCountryName('Turkey'), cjs.getCountryName('Turkey'));
    assert.deepEqual(getCountryCode('IN'), cjs.getCountryCode('IN'));
    assert.deepEqual(getCountryCurrency('INR'), cjs.getCountryCurrency('INR'));
});

test('ESM and CommonJS share one module instance', () => {
    assert.equal(getAll(), cjs.getAll());
});

test('ESM lookups behave like the documented API', () => {
    const [india] = getCountryName('india');

    assert.equal(india.code, 'IN');
    assert.equal(india.alpha_3, 'IND');
    assert.deepEqual(getCountryName(''), []);
    assert.deepEqual(getCountryCode('ZZ'), []);
});
