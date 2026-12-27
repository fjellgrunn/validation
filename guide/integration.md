# @fjell/validation · Integration

[npm 5.0.3](https://www.npmjs.com/package/@fjell/validation/v/5.0.3) · [Release source](https://github.com/fjellgrunn/validation/tree/593e066fba6d61072e1080a85400eb8049990ac3) · [Manifest](https://github.com/fjellgrunn/validation/blob/593e066fba6d61072e1080a85400eb8049990ac3/package.json)

This branch contains `4.4.0`. The example installs **5.0.3** in a new directory. Use the release source above when inspecting its implementation.

## Validate keys before a lookup

Check the kind and ID of the requested record and every parent. For a request under account A, a body containing a key under B must fail before storage access. Check the caller’s permissions separately.

| API | Use |
| --- | --- |
| `validateKey` | Check the supplied key against the operation’s declared types. |
| `validateComKey` | Check the leaf and parent locations for a contained record. |
| `validateLocations` | Verify the number, type and order of parent locations. |

Passing a key guard cannot prove that the record exists. Reject a malformed path before the store is called, then test absence and storage failure separately.

## Direct dependencies

Declared Fjell dependencies in the [release manifest](https://github.com/fjellgrunn/validation/blob/593e066fba6d61072e1080a85400eb8049990ac3/package.json).

- [`@fjell/logging`](https://getfjell.com/logging.html?language=typescript) · `5.0.2`
- [`@fjell/types`](https://getfjell.com/types.html?language=typescript) · `5.0.1`

## Related APIs

- [Primary keys and composite keys](https://getfjell.com/types.html?language=typescript)
- [Key equality and store behavior](https://getfjell.com/core.html?language=typescript)
- [Route parameters and authorization](https://getfjell.com/express-router.html?language=typescript)

[Run the example](usage.md) · [Verify the result](playbooks.md)
