# Working on @fjell/validation

[@fjell/validation@5.0.2](https://www.npmjs.com/package/@fjell/validation/v/5.0.2) · [source v5.0.2](https://github.com/fjellgrunn/validation/tree/a6d3e15d36719fb4db6f99672be3842fd85e641e) · [field guide](https://getfjell.com/validation.html?language=typescript)

Catch incomplete keys and malformed input at the point where it first enters the application.

**When to skip it.** An existing boundary validator may already enforce the full key and its parent sequence. Add a second pass only for a demonstrated gap.

## Before editing

**Branch differs.** At the time of this check `master` carried `4.4.0`. Run the example against the release below. Recheck exports and tests before changing this branch.

1. Read the [local decision](guide/index.md) and [integration boundaries](guide/integration.md). Confirm the application's actual version and dependencies.
2. Start with the [consumer example](guide/usage.md). What if the parents arrive in URL order? Compare the program's last line with the expected observation.
3. Reproduce against the [focused source tests](guide/playbooks.md) and report the exact revision and Node version. Exercise any new behavior in the application as well as in the library.

The package vocabulary varies by language. Apply the domain rules for the particular fields and references as well.

## Evidence for the change

Round-trip numeric zero. Try an empty location list and a missing parent. Reject the invalid shape before calling the store.

Include the failing assertion, the smallest change, the passing check and what remains unverified. Keep synthetic fixtures separate from customer data. If you only read the [machine-readable decision](https://getfjell.com/agents/validation.json), label the result as a proposal.
