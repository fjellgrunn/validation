import { describe, expect, it } from 'vitest';
import { summarizeKey, summarizePayload } from '../src/redact';

describe('payload summaries', () => {
  it('summarizes primitive and collection inputs', () => {
    expect(summarizePayload(undefined)).toBe('undefined');
    expect(summarizePayload(null)).toBe('null');
    expect(summarizePayload('hello')).toBe('"hello"');
    expect(summarizePayload('x'.repeat(101))).toContain('[truncated]');
    expect(summarizePayload(42)).toBe('42');
    expect(summarizePayload(false)).toBe('false');
    expect(summarizePayload([1, 2])).toBe('[Array(2)]');
    expect(summarizePayload(Symbol.for('test'))).toBe('Symbol(test)');
  });

  it('redacts named sensitive values and summarizes object fields', () => {
    const summary = summarizePayload({
      password: 'do-not-log', short: 'text', long: 'x'.repeat(101), count: 2,
      active: true, missing: undefined, empty: null, items: [1],
      date: new Date('2020-01-01T00:00:00Z'), nested: { secret: 'hidden' },
      extra: 'omitted'
    });
    expect(summary).not.toContain('do-not-log');
    expect(summary).toContain('[REDACTED]');
    expect(summary).toContain('[truncated]');
    expect(summary).toContain('[Array(1)]');
    expect(summary).toContain('2020-01-01');
    expect(summary).toContain('[Object]');
    expect(summary).toContain('...(+1 more)');
    expect(summarizePayload({ callback: () => {} })).toContain('function');
  });

  it('summarizes keys without disclosing identifiers', () => {
    expect(summarizeKey(null)).toBe('null');
    expect(summarizeKey({})).toContain('kt: ?');
    expect(summarizeKey({ kt: 'user', pk: 'sensitive' })).not.toContain('sensitive');
    const summary = summarizeKey({ kt: 'user', pk: 'secret', loc: [{ kt: 'team', lk: 'private' }] });
    expect(summary).toContain('team');
    expect(summary).not.toContain('secret');
    expect(summary).not.toContain('private');
    expect(summarizeKey({ loc: [{}] })).toContain('kt: ?');
  });
});
