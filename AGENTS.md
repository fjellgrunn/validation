# Using @fjell/validation 5.0.3 with an agent

A well-formed object can still name the wrong record. Validate the requested coordinate, returned identity and allowed shape at the boundary you own.

**Read first.** Open [FJELL_AGENT.json](FJELL_AGENT.json) beside this file. Check `distribution` against the application before selecting `validateComKey`. Check the installed version and integrity in the application's lockfile. A repository branch can predate the installed package.

Check the composite key against a coordinate built for the expected relationship. Keep the expected coordinate on the service. Deriving it from the input would allow a malformed path to validate itself.

**Skip it when appropriate.** A service that never accepts external data and has equivalent checks at this exact boundary may reuse those checks.

**First test.** Reverse the two locations while retaining all values. Check that the reader call count stays zero for the rejected input.

Choose the [API references](agent/api.md), [integration guide](agent/use.md), [verification steps](agent/verify.md) or [task instructions](agent/SKILL.md). Use the source instructions only in a matching checkout. This guidance grants no access or permission to change a service.

---

## Working in the source repository

The following project notes apply to the source checkout. Some commands and links refer to tests or tools omitted from installed packages. Check the cited revision before comparing results.

# Working on @fjell/validation

[@fjell/validation@5.0.2](https://www.npmjs.com/package/@fjell/validation/v/5.0.2) · [source v5.0.2](https://github.com/fjellgrunn/validation/tree/a6d3e15d36719fb4db6f99672be3842fd85e641e) · [field guide](https://getfjell.com/validation.html?language=typescript)

Catch incomplete keys and malformed input at the point where it first enters the application.

**When to skip it.** An existing boundary validator may already enforce the full key and its parent sequence. Add a second pass only for a demonstrated gap.

## Before editing

Use the verified tag for reproduction. Recheck the version in `package.json` before applying this to a newer checkout.

1. Read the [local decision](guide/index.md) and [integration boundaries](guide/integration.md). Confirm the application's actual version and dependencies.
2. Start with the [consumer example](guide/usage.md). What if the parents arrive in URL order? Compare the program's last line with the expected observation.
3. Reproduce against the [focused source tests](guide/playbooks.md) and report the exact revision and Node version. Exercise any new behavior in the application as well as in the library.

The package vocabulary varies by language. Apply the domain rules for the particular fields and references as well.

## Evidence for the change

Round-trip numeric zero. Try an empty location list and a missing parent. Reject the invalid shape before calling the store.

Include the failing assertion, the smallest change, the passing check and what remains unverified. Keep synthetic fixtures separate from customer data. If you only read the [machine-readable decision](https://getfjell.com/agents/validation.json), label the result as a proposal.
