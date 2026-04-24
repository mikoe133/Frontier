import { describe, it, expect } from 'vitest';
import { hash, hashStr, verifyHash } from '../hash';

describe('hash utilities', () => {
  it('hash() returns a SHA256 hex string', () => {
    const result = hash('hello');
    expect(result).toBeTypeOf('string');
    expect(result.length).toBe(64);
  });

  it('hash() produces consistent output for same input', () => {
    expect(hash('test')).toBe(hash('test'));
  });

  it('hash() produces different output for different input', () => {
    expect(hash('a')).not.toBe(hash('b'));
  });

  it('hashStr() returns a bcrypt hash string', async () => {
    const result = await hashStr('password123');
    expect(result).toBeTypeOf('string');
    expect(result.startsWith('$2')).toBe(true);
  });

  it('verifyHash() returns true for matching password', async () => {
    const hashed = await hashStr('mypassword');
    const isValid = await verifyHash('mypassword', hashed);
    expect(isValid).toBe(true);
  });

  it('verifyHash() returns false for non-matching password', async () => {
    const hashed = await hashStr('correct');
    const isValid = await verifyHash('wrong', hashed);
    expect(isValid).toBe(false);
  });
});
