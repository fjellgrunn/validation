#!/usr/bin/env bash
set -euo pipefail
root="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)"
[[ $# -ge 1 && $# -le 2 && -f "$1" ]]
archive="$(realpath -- "$1")"
if [[ $# == 2 ]]; then
  consumer="$2"
  mkdir "$consumer"
else
  consumer="$(mktemp -d)"
  trap 'rm -rf -- "$consumer"' EXIT
fi
cd "$consumer"
export npm_config_registry=https://registry.npmjs.org
printf '%s\n' '{"name":"fjell-validation-packed-consumer","version":"0.0.0","private":true,"type":"module"}' > package.json
npm install --ignore-scripts --no-audit --no-fund --save-exact "$archive"
node --input-type=module - "$root/package.json" <<'JS'
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = (p) => JSON.parse(readFileSync(p, 'utf8'));
const expected = read(process.argv[2]);
const packages = read('package-lock.json').packages;
const validation = packages['node_modules/@fjell/validation'];
assert.equal(validation.version, expected.version);
assert.deepEqual(validation.dependencies, expected.dependencies);
assert.deepEqual(Object.keys(packages).filter((p) => p && p !== 'node_modules/@fjell/validation').sort(),
  Object.keys(expected.dependencies).map((p) => `node_modules/${p}`).sort());
for (const [name, version] of Object.entries(expected.dependencies)) {
  const leaf = packages[`node_modules/${name}`];
  assert.equal(leaf.version, version);
  assert.equal(leaf.resolved, `https://registry.npmjs.org/${name}/-/${name.split('/')[1]}-${version}.tgz`);
  assert.match(leaf.integrity, /^sha512-/);
}
JS
runtime=$(node --input-type=module <<'JS'
import assert from 'node:assert/strict';
import { validateKey } from '@fjell/validation';
const coordinate = { kta: ['member'], scopes: [] };
assert.doesNotThrow(() => validateKey({ kt: 'member', pk: 'id1' }, coordinate, 'get'));
assert.throws(() => validateKey({ kt: 'other', pk: 'id1' }, coordinate, 'get'));
console.log('Packed Validation runtime passed');
JS
)
[[ "$runtime" == 'Packed Validation runtime passed' ]]
printf '%s\n' "$runtime"
cat > contract.ts <<'TS'
import { validateKey } from '@fjell/validation';
import type { Coordinate, PriKey } from '@fjell/types';
import type { PriKey as KeySubpath } from '@fjell/types/key';
const key: PriKey<'member'> = { kt: 'member', pk: 'id1' };
const subpathKey: KeySubpath<'member'> = key;
const coordinate: Coordinate<'member'> = { kta: [subpathKey.kt], scopes: [] };
validateKey(key, coordinate, 'get');
// @ts-expect-error: validateKey takes a key, not a string.
validateKey('member', coordinate, 'get');
TS
node "$root/node_modules/typescript/bin/tsc" --target ES2022 --module NodeNext --strict --skipLibCheck false --noEmit contract.ts
printf '%s\n' 'Strict NodeNext passed'
node "$root/node_modules/typescript/bin/tsc" --target ES2022 --module ESNext --moduleResolution Bundler --strict --skipLibCheck false --noEmit contract.ts
printf '%s\n' 'Strict Bundler passed'
npm audit --omit=dev --audit-level=info --json > audit.json
node -e 'require("node:assert/strict").equal(require("./audit.json").metadata.vulnerabilities.total, 0)'
printf '%s\n' 'Zero production audit findings'

# The logger batches diagnostics. Inspect both streams after the process has exited.
diagnostics=$(LOG_LEVEL=TRACE node --input-type=module 2>&1 <<'JS'
import assert from 'node:assert/strict';
import { validateKey, validateLocations, validatePK, validateQuery } from '@fjell/validation';
const loc = [{ kt: 'team', lk: 'owner-sentinel' }];
const key = { kt: 'registration', pk: 0, loc };
const coordinate = { kta: ['registration', 'team'], scopes: ['scope-sentinel'] };
const op = 'operation-sentinel';
validateKey(key, coordinate, op);
validateLocations(loc, coordinate, op);
validatePK({ key, name: 'body-sentinel' }, 'registration');
validateQuery({ compoundCondition: { compoundType: 'AND', conditions: [
  { column: 'name', operator: '==', value: 'filter-sentinel' }
] } }, op);
assert.throws(() => validateKey({ ...key, kt: 'wrong' }, coordinate, op), /Invalid key type for operation-sentinel operation/);
JS
)
[[ "$diagnostics" == *'Key validation passed'* && "$diagnostics" == *'Checking Return Type'* ]]
[[ "$diagnostics" == *'Key type mismatch'* && "$diagnostics" != *'sentinel'* ]]
printf '%s\n' 'Packed validation diagnostics passed'
