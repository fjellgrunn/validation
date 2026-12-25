# @fjell/validation playbook

[@fjell/validation@5.0.2](https://www.npmjs.com/package/@fjell/validation/v/5.0.2) · [source v5.0.2](https://github.com/fjellgrunn/validation/tree/a6d3e15d36719fb4db6f99672be3842fd85e641e) · [field guide](https://getfjell.com/validation.html?language=typescript)

**Branch differs.** At the time of this check `master` carried `4.4.0`. Run the example against the release below. Recheck exports and tests before changing this branch.

## 1. Decide before adding a dependency

Catch incomplete keys and malformed input at the point where it first enters the application. An existing boundary validator may already enforce the full key and its parent sequence. Add a second pass only for a demonstrated gap.

Read the [decision record](https://getfjell.com/agents/validation.json) or run `node src/cli.mjs explain validation typescript` in [Navigator v0.2.0](https://github.com/fjellgrunn/navigator/tree/v0.2.0). The decision includes a proposed test. An adviser cannot certify the environment where your application will run.

## 2. Reproduce one behavior

Follow [the consumer run](usage.md). Match the package version, source SHA-256 and observation from `node scripts/run.mjs --json validation` with the [pinned recipe](https://github.com/fjellgrunn/example-node/blob/a67a9797ed28874a4d0cb6c7c2512ea2673ae076/recipes.json). If the dependency tree differs, record it before changing any code.

The negative case produces an expected order diagnostic. Correct structure alone cannot establish ownership.

## 3. Check the source

Use Node.js 22.14+ or 24 in a fresh folder. The checked source revision is `a6d3e15d36719fb4db6f99672be3842fd85e641e`.

~~~sh
git clone --depth 1 --branch v5.0.2 https://github.com/fjellgrunn/validation.git inspect-validation
cd inspect-validation
test "$(git rev-parse HEAD)" = "a6d3e15d36719fb4db6f99672be3842fd85e641e" || exit 1
npm ci
node node_modules/vitest/vitest.mjs run tests/Diagnostics.test.ts tests/KeyValidator.test.ts tests/LocationValidator.test.ts
~~~

This focused run passed **73 tests** on each of Node.js 22.24 and 24.24. The consumer above runs against npm. The tests here exercise a source checkout.

- [tests/Diagnostics.test.ts](https://github.com/fjellgrunn/validation/blob/a6d3e15d36719fb4db6f99672be3842fd85e641e/tests/Diagnostics.test.ts)
- [tests/KeyValidator.test.ts](https://github.com/fjellgrunn/validation/blob/a6d3e15d36719fb4db6f99672be3842fd85e641e/tests/KeyValidator.test.ts)
- [tests/LocationValidator.test.ts](https://github.com/fjellgrunn/validation/blob/a6d3e15d36719fb4db6f99672be3842fd85e641e/tests/LocationValidator.test.ts)

## 4. Extend the exercise

Run the check on both create and update. Count adapter calls. Mismatched parents should trigger zero writes. Then swap only the team ID and check the caller’s permissions.

This is a proposed application check. Record the setup, inputs, observations and any remaining differences. State whether the backing service was real, emulated or absent.
