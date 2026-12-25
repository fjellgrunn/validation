import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { ComKey, Coordinate, Item } from '@fjell/types';
import {
  validateActionName, validateFacetName, validateFinderName, validateKey,
  validateKeys, validateLocations, validateOperationParams, validatePK, validateQuery
} from '../src/index';

const sink = vi.hoisted(() => ({
  debug: vi.fn(), trace: vi.fn(), error: vi.fn()
}));
vi.mock('@fjell/logging', () => ({ default: { getLogger: () => sink } }));

const operation = 'private-operation-sentinel';
const key: ComKey<'registration', 'season', 'team'> = {
  kt: 'registration',
  pk: 0,
  loc: [{ kt: 'season', lk: 'year-sentinel' }, { kt: 'team', lk: 'team-sentinel' }]
};
const coordinate: Coordinate<'registration', 'season', 'team'> = {
  kta: ['registration', 'season', 'team'],
  scopes: ['scope-sentinel'],
  toString: () => 'coordinate-sentinel'
};

function expectStaticDiagnostics() {
  for (const logger of Object.values(sink)) {
    for (const args of logger.mock.calls) {
      expect(args).toHaveLength(1);
      expect(args[0]).toBeTypeOf('string');
      expect(args[0]).not.toContain('sentinel');
    }
  }
}

describe('validator diagnostics', () => {
  beforeEach(() => { vi.clearAllMocks(); });

  it('reports successful checks without the key, its parents or the caller-supplied operation', () => {
    validateKey(key, coordinate, operation);
    validateLocations(key.loc, coordinate, operation);
    expect(sink.debug.mock.calls).toEqual([
      ['Validating key'], ['Key validation passed'],
      ['Validating locations'], ['Location key array validation passed']
    ]);
    expectStaticDiagnostics();
  });

  it('keeps the validation failure available to the caller without sending it to the logger', () => {
    const misplaced = { ...key, loc: [key.loc[1], key.loc[0]] };
    expect(() => validateKey(misplaced as unknown as typeof key, coordinate, operation))
      .toThrow('Location key array order mismatch for ' + operation);
    expect(sink.error).toHaveBeenCalledExactlyOnceWith('Location key array order mismatch');
    expectStaticDiagnostics();
  });

  it('preserves the Item and emits no record data at TRACE level', () => {
    const item = { key, name: 'player-sentinel' } as unknown as Item<'registration', 'season', 'team'>;
    expect(validateKeys(item, coordinate.kta)).toBe(item);
    expect(validatePK(item, 'registration')).toBe(item);
    expect(sink.trace).toHaveBeenCalledTimes(2);
    expectStaticDiagnostics();
  });

  it('keeps lookup names, filters and parameters out of both debug and error calls', () => {
    validateQuery({ compoundCondition: {
      compoundType: 'AND',
      conditions: [{ column: 'name', operator: '==', value: 'filter-sentinel' }]
    } }, operation);
    validateOperationParams({ name: 'param-sentinel' }, operation);
    validateFinderName('finder-sentinel', operation);
    validateActionName('action-sentinel', operation);
    validateFacetName('facet-sentinel', operation);
    expect(sink.debug).toHaveBeenCalledTimes(5);
    expect(() => validateActionName('', operation)).toThrow();
    expect(() => validateActionName('   ', operation)).toThrow();
    expect(sink.error.mock.calls).toEqual([['Invalid action name'], ['Empty action name']]);
    expectStaticDiagnostics();
  });
});
