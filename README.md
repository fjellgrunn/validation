[![Fjell Validation · TypeScript. Check keys and records at the boundary.](https://raw.githubusercontent.com/fjellgrunn/.github/852d51c72c2be6148576036a765d66b113c54f45/art/validation.jpg)](https://getfjell.com/validation.html?language=typescript)

[Field guide](https://getfjell.com/validation.html?language=typescript) · [Diagram](https://getfjell.com/diagrams.html?language=typescript#flow-validation) · [Connections](https://getfjell.com/architecture.html?language=typescript#part-validation) · [For agents](https://getfjell.com/agents.html)

# @fjell/validation

> Check a key at a boundary. Accept a numeric zero, then swap two parents and require the malformed path to fail.

## What if the parents arrive in URL order?

**[@fjell/validation@5.0.2](https://github.com/fjellgrunn/validation/tree/a6d3e15d36719fb4db6f99672be3842fd85e641e) · Node.js 22 + 24**

Zero passed. A reversed parent chain failed before storage.

[Run the example](guide/usage.md) · [View source](https://github.com/fjellgrunn/example-node/blob/a67a9797ed28874a4d0cb6c7c2512ea2673ae076/examples/validation.mts) · [Agent playbook](guide/playbooks.md) · [When to use it](guide/index.md)

The negative case produces an expected order diagnostic. Correct structure alone cannot establish ownership.

> At verification, this branch carried 4.4.0. Use the linked tag to reproduce @fjell/validation@5.0.2.

Validation logic for Fjell items and keys. This package contains validators that can be used on both client and server side.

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

