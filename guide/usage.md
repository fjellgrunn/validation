# What if the parents arrive in URL order?

[@fjell/validation@5.0.2](https://www.npmjs.com/package/@fjell/validation/v/5.0.2) · [source v5.0.2](https://github.com/fjellgrunn/validation/tree/a6d3e15d36719fb4db6f99672be3842fd85e641e) · [field guide](https://getfjell.com/validation.html?language=typescript)

A key carries the nearest parent first. The validator accepts a zero identifier and throws when the season and team trade places.

## Run with a checked lockfile

Use Node.js 22.14+ or 24. In a fresh parent directory run the following. The lab's checkout contains all sixteen exercises. The standalone variant below installs just this example’s inputs.

~~~sh
git clone --depth 1 --branch v0.1.0 https://github.com/fjellgrunn/example-node.git fjell-node-lab
cd fjell-node-lab
node scripts/run.mjs --describe validation
npm ci
npm test
node scripts/run.mjs --json validation
~~~

Look for this observation in the JSON result.

> Zero passed. A reversed parent chain failed before storage.

The negative case produces an expected order diagnostic. Correct structure alone cannot establish ownership.

## Run only this program

Start in a new empty directory outside the lab. Save the following as `package.json`. Keep the resulting lockfile for a repeatable run. It pins transitive versions that can change on a new resolution.

~~~json
{
  "name": "club-validation",
  "private": true,
  "type": "module",
  "version": "0.0.0",
  "dependencies": {
    "@fjell/validation": "5.0.2",
    "@fjell/types": "5.0.0",
    "@fjell/core": "5.0.2"
  },
  "devDependencies": {
    "typescript": "5.9.3",
    "@types/node": "22.20.8"
  }
}
~~~

Save [validation.mts](https://github.com/fjellgrunn/example-node/blob/a67a9797ed28874a4d0cb6c7c2512ea2673ae076/examples/validation.mts) alongside the manifest. This listing matches its source at `a67a9797ed28`.

~~~ts
import assert from "node:assert/strict";
import { validateComKey } from "@fjell/validation";
import { createCoordinate } from "@fjell/core";
import type { ComKey } from "@fjell/types";

const coordinate = createCoordinate<"registration", "season", "team">([
  "registration",
  "season",
  "team",
]);
const key: ComKey<"registration", "season", "team"> = {
  kt: "registration",
  pk: 0,
  loc: [
    { kt: "season", lk: 2026 },
    { kt: "team", lk: "harbor" },
  ],
};
validateComKey(key, coordinate, "read");

// A wire payload may arrive in URL order. Check it before a lookup.
const incoming = structuredClone(key);
incoming.loc.reverse();
assert.throws(() => validateComKey(incoming, coordinate, "read"), /order|expected/i);
assert.equal(key.loc[0].kt, "season");
console.log("Zero passed. A reversed parent chain failed before storage.");
~~~

The two compiler invocations check Bundler resolution and produce a NodeNext build. Check the audit output, including any advisories below the failure threshold.

~~~sh
npm install --package-lock-only
npm ci
npm ls --all
npm audit --audit-level=high
node node_modules/typescript/bin/tsc validation.mts --strict --noUncheckedIndexedAccess --verbatimModuleSyntax --noEmitOnError --target ES2022 --types node --outDir build --noEmit --module ESNext --moduleResolution Bundler
node node_modules/typescript/bin/tsc validation.mts --strict --noUncheckedIndexedAccess --verbatimModuleSyntax --noEmitOnError --target ES2022 --types node --outDir build --module NodeNext
node build/validation.mjs
~~~

Both variants used synthetic data. The stand-alone program prints the observation above. [Try a related failure case](playbooks.md) or [review the integration](integration.md).
