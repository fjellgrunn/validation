# Connecting @fjell/validation

**Branch differs.** At the time of this check `master` carried `4.4.0`. Run the example against the release below. Recheck exports and tests before changing this branch.

## Where it fits

Catch incomplete keys and malformed input at the point where it first enters the application. The package vocabulary varies by language. Apply the domain rules for the particular fields and references as well.

The [example](usage.md) makes one point observable. A key carries the nearest parent first. The validator accepts a zero identifier and throws when the season and team trade places. The negative case produces an expected order diagnostic. Correct structure alone cannot establish ownership.

## Two connections to consider

| Neighbor | How the application uses it |
| --- | --- |
| [@fjell/types](https://getfjell.com/types.html?language=typescript) | Use a composite key for a registration that cannot exist outside its season. |
| [@fjell/express-router](https://getfjell.com/express-router.html?language=typescript) | Check the route, body and authenticated owner before giving a write to the library. |

These are design choices. The actual direct Fjell relationships in the [release manifest](https://github.com/fjellgrunn/validation/blob/a6d3e15d36719fb4db6f99672be3842fd85e641e/package.json) are listed below.

[@fjell/logging](https://getfjell.com/logging.html?language=typescript), [@fjell/types](https://getfjell.com/types.html?language=typescript).

## Try the boundary in your application

Round-trip numeric zero. Try an empty location list and a missing parent. Reject the invalid shape before calling the store.

Check an outcome and its side effects separately. Keep the authorization decision with the application. [Read the related chapters](https://getfjell.com/books.html#route-identity) or [run the focused checks](playbooks.md).
