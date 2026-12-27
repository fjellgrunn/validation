# @fjell/validation · Test an integration

[npm 5.0.3](https://www.npmjs.com/package/@fjell/validation/v/5.0.3) · [Release source](https://github.com/fjellgrunn/validation/tree/593e066fba6d61072e1080a85400eb8049990ac3) · [Manifest](https://github.com/fjellgrunn/validation/blob/593e066fba6d61072e1080a85400eb8049990ac3/package.json)

This branch contains `4.4.0`. The example installs **5.0.3** in a new directory. Use the release source above when inspecting its implementation.

## Verify the release

1. Use an empty directory and the [example program](https://github.com/fjellgrunn/validation/blob/master/docs/validation.mjs). Check the output against the example below.
2. Inspect the dependency tree with `npm ls @fjell/validation` and confirm `5.0.3`. Match the installed version to the [release source](https://github.com/fjellgrunn/validation/tree/593e066fba6d61072e1080a85400eb8049990ac3) before comparing behavior.
3. Test a missing ancestor, reversed locations, an incorrect parent and numeric ID zero. Count storage calls and confirm that rejected requests never reach the adapter.

Passing a key guard cannot prove that the record exists. Reject a malformed path before the store is called, then test absence and storage failure separately.

## Reject a reversed parent chain

The closest parent comes first in loc. Check the number of ancestors, the application’s ID rules and the caller’s permissions before querying a store.

Save [validation.mjs](https://github.com/fjellgrunn/validation/blob/master/docs/validation.mjs) in an empty directory. Run the following with Node.js 22.14+ or 24 and npm.

```sh
npm install --save-exact @fjell/validation@5.0.3 @fjell/core@5.0.3
node validation.mjs
```

```js
import { validateComKey } from "@fjell/validation";
import { createCoordinate } from "@fjell/core";

const coordinate = createCoordinate(["entry", "statement", "account"]);
const loc = [{ kt: "statement", lk: 3 }, { kt: "account", lk: "A" }];
const key = { kt: "entry", pk: 0, loc };
validateComKey(key, coordinate, "get");
console.log("accepted");
try {
  validateComKey({ ...key, loc: [...loc].reverse() }, coordinate, "get");
} catch (error) {
  if (!/order|expected/i.test(error.message)) throw error;
  console.log("rejected");
}
```

Expected output

```text
accepted
rejected
```

## Review a change

Check the consumer’s lockfile and the selected operation before editing. Reproduce the failing case in isolation. Keep a regression test for both success and failure. Compare the observable result and generated requests or stored values with the previous release before rollout.

[API reference](https://getfjell.com/validation.html?language=typescript) · [Diagram](https://getfjell.com/diagrams.html?language=typescript#flow-validation) · [Dependencies](https://getfjell.com/architecture.html?language=typescript#part-validation) · [Tests](https://getfjell.com/validation.html?language=typescript#reference-check)
