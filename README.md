# @fjell/validation

Checks the kind, ID and parent order of an Item key against its expected coordinate. Validate application fields, permissions and the required ancestor count separately.

[npm 5.0.3](https://www.npmjs.com/package/@fjell/validation/v/5.0.3) · [Release source](https://github.com/fjellgrunn/validation/tree/593e066fba6d61072e1080a85400eb8049990ac3) · [Manifest](https://github.com/fjellgrunn/validation/blob/593e066fba6d61072e1080a85400eb8049990ac3/package.json)

This branch contains `4.4.0`. The example installs **5.0.3** in a new directory. Use the release source above when inspecting its implementation.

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

## Validate keys before a lookup

Check the kind and ID of the requested record and every parent. For a request under account A, a body containing a key under B must fail before storage access. Check the caller’s permissions separately.

| API | Use |
| --- | --- |
| `validateKey` | Check the supplied key against the operation’s declared types. |
| `validateComKey` | Check the leaf and parent locations for a contained record. |
| `validateLocations` | Verify the number, type and order of parent locations. |

Passing a key guard cannot prove that the record exists. Reject a malformed path before the store is called, then test absence and storage failure separately.

## Application checks

Test a missing ancestor, reversed locations, an incorrect parent and numeric ID zero. Count storage calls and confirm that rejected requests never reach the adapter.

## Documentation

[API reference](https://getfjell.com/validation.html?language=typescript) · [Diagram](https://getfjell.com/diagrams.html?language=typescript#flow-validation) · [Dependencies](https://getfjell.com/architecture.html?language=typescript#part-validation) · [Tests](https://getfjell.com/validation.html?language=typescript#reference-check)

[Integration and tests](https://github.com/fjellgrunn/validation/blob/master/docs/README.md) · [More examples](https://getfjell.com/example-node.html#sample-validation) · [Agent guide](https://getfjell.com/agents.html#guide-validation)

## Source branch

The notes below refer to the earlier source line in this branch (`4.4.0`). For the npm API and installation command, use the version listed above.

<details>
<summary>Earlier API notes and migration details</summary>

## Installation

```bash
npm install @fjell/validation
```

## Usage

```typescript
import { validatePriKey } from '@fjell/validation';

const account = { kt: 'account', pk: 0 } as const;
validatePriKey(account, 'account', 'get');
```

This check accepts the numeric identifier `0` and throws if the key has the wrong kind. Check the caller’s permission to read that account separately.

</details>
