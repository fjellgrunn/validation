# @fjell/validation in a team roster

[@fjell/validation@5.0.2](https://www.npmjs.com/package/@fjell/validation/v/5.0.2) · [source v5.0.2](https://github.com/fjellgrunn/validation/tree/a6d3e15d36719fb4db6f99672be3842fd85e641e) · [field guide](https://getfjell.com/validation.html?language=typescript)

**Branch differs.** At the time of this check `master` carried `4.4.0`. Run the example against the release below. Recheck exports and tests before changing this branch.

## What if the parents arrive in URL order?

A key carries the nearest parent first. The validator accepts a zero identifier and throws when the season and team trade places.

| Decision | Criterion |
| --- | --- |
| Choose this library | Catch incomplete keys and malformed input at the point where it first enters the application. |
| Keep it simpler | An existing boundary validator may already enforce the full key and its parent sequence. Add a second pass only for a demonstrated gap. |
| Responsibility of the caller | The package vocabulary varies by language. Apply the domain rules for the particular fields and references as well. |

## Choose a starting point

- [Run one program](usage.md) from a clean consumer. Expected result — Zero passed. A reversed parent chain failed before storage.
- [Trace the interfaces](integration.md) to see what belongs in the surrounding application.
- [Check the source and plan a failure case](playbooks.md) against the verified release.
- [Read the field books](https://getfjell.com/books.html#route-identity) · Should this be an Item, a PItem or a CItem?

[Decision data](https://getfjell.com/agents/validation.json) · [All sixteen exercises](https://github.com/fjellgrunn/example-node/blob/a67a9797ed28874a4d0cb6c7c2512ea2673ae076/recipes.json)
