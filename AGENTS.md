# Working on @fjell/validation

## Match the caller to its version

This checkout of `master` contains 4.4.0. Check the caller's lockfile and resolved package first. If it uses 5.0.3, open the installed `@fjell/validation/AGENTS.md` and its adjacent `FJELL_AGENT.json`. For another version, confirm its own declarations and tests before applying guidance.

**[@fjell/validation 5.0.3](https://github.com/fjellgrunn/validation/blob/593e066fba6d61072e1080a85400eb8049990ac3/AGENTS.md)** · [Contract](https://github.com/fjellgrunn/validation/blob/593e066fba6d61072e1080a85400eb8049990ac3/FJELL_AGENT.json) · [API](https://github.com/fjellgrunn/validation/blob/593e066fba6d61072e1080a85400eb8049990ac3/agent/api.md) · [Integration](https://github.com/fjellgrunn/validation/blob/593e066fba6d61072e1080a85400eb8049990ac3/agent/use.md) · [Checks](https://github.com/fjellgrunn/validation/blob/593e066fba6d61072e1080a85400eb8049990ac3/agent/verify.md) · [Playbook](https://github.com/fjellgrunn/validation/blob/593e066fba6d61072e1080a85400eb8049990ac3/agent/SKILL.md)

Give a coding assistant the [example](https://github.com/fjellgrunn/example-node/blob/e2e65a79e7de063ed90d258fa3e14faca21c11ce/examples/validation.mts) and ask it to read `validateComKey` before editing.

> Keep the number zero and reverse just the parent order. Explain where each key is checked. What else must happen before either team can read the registration?

In the [Node.js lab](https://github.com/fjellgrunn/example-node/blob/e2e65a79e7de063ed90d258fa3e14faca21c11ce/README.md), run `node scripts/run.mjs --describe validation` before installation. After a reviewed `npm ci` there, use `node scripts/run.mjs --guide validation` to verify the installed files. Compile the programs with `npm run build`. Run `npm run example -- validation` and compare the result with your prediction.

## Earlier example for 5.0.2

[@fjell/validation@5.0.2](https://www.npmjs.com/package/@fjell/validation/v/5.0.2) · [source v5.0.2](https://github.com/fjellgrunn/validation/tree/a6d3e15d36719fb4db6f99672be3842fd85e641e) · [field guide](https://getfjell.com/validation.html?language=typescript)

Catch incomplete keys and malformed input at the point where it first enters the application.

**When to skip it.** An existing boundary validator may already enforce the full key and its parent sequence. Add a second pass only for a demonstrated gap.

## Before editing

**Branch differs.** At the time of this check `master` carried `4.4.0`. Run this earlier example against the release directly above. Recheck exports and tests before changing this branch.

1. Read the [local decision](guide/index.md) and [integration boundaries](guide/integration.md). Confirm the application's actual version and dependencies.
2. Start with the [consumer example](guide/usage.md). What if the parents arrive in URL order? Compare the program's last line with the expected observation.
3. Reproduce against the [focused source tests](guide/playbooks.md) and report the exact revision and Node version. Exercise any new behavior in the application as well as in the library.

The package vocabulary varies by language. Apply the domain rules for the particular fields and references as well.

## Evidence for the change

Round-trip numeric zero. Try an empty location list and a missing parent. Reject the invalid shape before calling the store.

Include the failing assertion, the smallest change, the passing check and what remains unverified. Keep synthetic fixtures separate from customer data. If you only read the [machine-readable decision](https://getfjell.com/agents/validation.json), label the result as a proposal.
