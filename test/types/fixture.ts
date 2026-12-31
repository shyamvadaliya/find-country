// Type-level test for index.d.ts. Compiled with `tsc --noEmit`; it is never
// run, and TypeScript is never a dependency of the published package.
//
// It exists to catch declarations drifting away from index.js: every export is
// referenced here, with the argument shapes the implementation actually accepts.

import {
    getAll,
    getCountryName,
    getCountryCode,
    getCountryCurrency,
    type Country
} from '../../index.js';

// --- every export is callable with the documented signature ---------------

const all: Country[] = getAll();
const byName: Country[] = getCountryName('India');
const byCode: Country[] = getCountryCode('IN');
const byCurrency: Country[] = getCountryCurrency('INR');

// --- the full record shape, all ten fields -------------------------------

const india: Country | undefined = byName[0];

if (india !== undefined) {
    const name: string = india.name;
    const code: string = india.code;
    const id: number = india.id;
    const phone: number = india.phone;
    const symbol: string = india.symbol;
    const capital: string = india.capital;
    const currency: string = india.currency;
    const continent: string = india.continent;
    const continentCode: string = india.continent_code;
    const alpha3: string = india.alpha_3;

    void [name, code, id, phone, symbol, capital, currency, continent, continentCode, alpha3];
}

// --- falsy input is accepted, because the implementation returns [] ------
// Callers holding a `string | undefined` must not be forced to narrow first.

declare const maybe: string | undefined;
declare const nullable: string | null;

void getCountryName(maybe);
void getCountryName(nullable);
void getCountryName(undefined);
void getCountryName();
void getCountryCode(maybe);
void getCountryCode(nullable);
void getCountryCode();
void getCountryCurrency(maybe);
void getCountryCurrency(nullable);
void getCountryCurrency();

// --- things that should NOT type-check -----------------------------------

// @ts-expect-error getAll takes no arguments
getAll('India');

// @ts-expect-error lookups take a string, not a number
getCountryCode(91);

// @ts-expect-error records carry no such field
void all[0]?.states;

// @ts-expect-error id is a number, not a string
const wrongId: string = byCode[0]!.id;
void wrongId;

void [all, byName, byCode, byCurrency];
