# Changelog

## 3.0.0

### Breaking

- Added an `exports` map, so deep imports into the package no longer resolve.
  `require('find-country/index.js')` now throws `ERR_PACKAGE_PATH_NOT_EXPORTED`.
  `require('find-country/assets/country.json')` is kept as an explicit subpath
  and still works.

### Added

- TypeScript declarations (`index.d.ts`), hand-written to match the runtime
  API. No TypeScript dependency and no build step. The lookup parameters are
  typed `string | undefined | null`, since the implementation returns `[]` for
  falsy input and callers holding an env var or query param should not be
  forced to narrow.
- ESM support. `index.mjs` re-exports the CommonJS module under named bindings
  plus a default, so `import { getCountryName } from 'find-country'` works and
  `require()` is untouched. The `exports` map routes `import`, `require` and
  `types`; `main` is kept for older resolvers.
- CI (`.github/workflows/ci.yml`): tests on Node 18, 20, 22, 24 and 26, plus a
  type check.

### Fixed

- `npm test` used a quoted glob, which Node 18 and 20 do not expand. The
  matrix CI caught it. Test files are now listed explicitly, because
  `node --test test/` is not a substitute — Node 24 tries to `require` the
  directory and throws.

## 2.0.0

### Breaking

- Country names updated to current ISO 3166-1: `Turkey` → `Türkiye`,
  `Swaziland` → `Eswatini`,
  `Macedonia, the Former Yugoslav Republic of` → `North Macedonia`,
  `Czech Republic` → `Czechia`, `Cape Verde` → `Cabo Verde`,
  `Libyan Arab Jamahiriya` → `Libya`,
  `Palestinian Territory, Occupied` → `Palestine, State of`. Names stored
  without their diacritics now carry them: `Åland Islands`, `Côte d'Ivoire`,
  `Curaçao`, `Réunion`, `Saint Barthélemy`.
- Dissolved entities removed: `AN` (Netherlands Antilles, 2010) and `CS`
  (Serbia and Montenegro, 2006). 252 records down to 250.

### Added

- A former-name alias map, so `getCountryName('Turkey')` still resolves to
  Türkiye. Consulted only when an exact match finds nothing, so canonical
  names always win.

### Fixed

- Currencies: Croatia `HRK` → `EUR`, Bulgaria `BGN` → `EUR`, Venezuela
  `VEF` → `VES`, Mauritania `MRO` → `MRU`, São Tomé and Príncipe
  `STD` → `STN`, Sierra Leone `SLL` → `SLE`, Zimbabwe `ZWL` → `ZWG`,
  Curaçao and Sint Maarten `ANG` → `XCG`. Antarctica, South Georgia and
  Palestine now carry an empty `currency` rather than an invented or de-facto
  one.
- Capitals: Burundi `Bujumbura` → `Gitega`, Palau `Melekeok` → `Ngerulmud`,
  Ukraine `Kiev` → `Kyiv`, plus corrected spellings for Bern, Singapore,
  Tripoli, Ulaanbaatar, Laayoune, South Tarawa, Douglas and Ciudad de la Paz.
- Calling codes for `BV`, `CC`, `CD`, `HM`, `SX`, `TM` and `WS`.
- Currency symbols for 20+ countries, mostly Arabic-script symbols stored with
  their characters reversed (`ا.د` → `د.ا`) and three-letter codes used where a
  symbol belongs (`KHR` → `៛`).
- `RO` had alpha-3 `ROM`; it is `ROU`.

## 1.0.2

### Fixed

- **The package could not be imported at all.** `index.js` required
  `./assets/state.json`, a file that has never existed in this repository or in
  any published tarball, and the binding it created was never used. Because the
  require sat at module scope, every `require('find-country')` threw
  `MODULE_NOT_FOUND` before any code ran. This affected 1.0.0 and 1.0.1, both
  of which are now deprecated on npm.

  Published on the 1.x line deliberately, so anyone on `^1.0.1` picks up the
  fix without a major upgrade.

### Added

- A test suite (`test/index.test.js`) on the built-in `node:test` runner, with
  no dependencies. Covers module load, the documented record shape,
  code/alpha_3 uniqueness, and match / case-insensitivity / no-match /
  falsy-input behaviour for all three lookups.
- A `files` allowlist, so the test suite stays out of the published tarball.

### Changed

- `npm test` was a placeholder that ran `exit 1`. It now runs the suite.

## 1.0.1 and 1.0.0

Deprecated. Broken on import — see 1.0.2.
