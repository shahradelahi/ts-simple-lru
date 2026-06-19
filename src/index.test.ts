import { describe, expect, it, vi } from 'vitest';

import { SimpleLRU } from '.';

describe('SimpleLRU', () => {
  it('should initialize with correct maxSize', () => {
    const lru = new SimpleLRU(3);
    expect(lru.maxSize).toBe(3);
    expect(lru.size).toBe(0);
  });

  it('should throw TypeError for invalid maxSize values', () => {
    expect(() => new SimpleLRU(0)).toThrow(TypeError);
    expect(() => new SimpleLRU(-1)).toThrow(TypeError);
    expect(() => new SimpleLRU(1.5)).toThrow(TypeError);
    expect(() => new SimpleLRU('3' as any)).toThrow(TypeError);
  });

  it('should support basic set and get operations', () => {
    const lru = new SimpleLRU<string, number>(2);
    lru.set('a', 1);
    lru.set('b', 2);

    expect(lru.get('a')).toBe(1);
    expect(lru.get('b')).toBe(2);
    expect(lru.get('c')).toBeUndefined();
  });

  it('should evict least recently used item when capacity is exceeded', () => {
    const lru = new SimpleLRU<string, number>(2);
    lru.set('a', 1);
    lru.set('b', 2);

    expect(lru.size).toBe(2);

    // This should evict 'a' (the least recently used item)
    lru.set('c', 3);

    expect(lru.size).toBe(2);
    expect(lru.get('a')).toBeUndefined();
    expect(lru.get('b')).toBe(2);
    expect(lru.get('c')).toBe(3);
  });

  it('should update MRU order on get', () => {
    const lru = new SimpleLRU<string, number>(2);
    lru.set('a', 1);
    lru.set('b', 2);

    // Access 'a' so it becomes the most recently used
    expect(lru.get('a')).toBe(1);

    // This should now evict 'b' instead of 'a'
    lru.set('c', 3);

    expect(lru.get('b')).toBeUndefined();
    expect(lru.get('a')).toBe(1);
    expect(lru.get('c')).toBe(3);
  });

  it('should update MRU order on re-set of existing key', () => {
    const lru = new SimpleLRU<string, number>(2);
    lru.set('a', 1);
    lru.set('b', 2);

    // Update 'a' value, which should move it to MRU position
    lru.set('a', 10);

    // This should now evict 'b' instead of 'a'
    lru.set('c', 3);

    expect(lru.get('b')).toBeUndefined();
    expect(lru.get('a')).toBe(10);
    expect(lru.get('c')).toBe(3);
  });

  it('should call onEvict callback when an item is evicted', () => {
    const onEvict = vi.fn();
    const lru = new SimpleLRU<string, number>(2, { onEvict });

    lru.set('a', 1);
    lru.set('b', 2);

    expect(onEvict).not.toHaveBeenCalled();

    lru.set('c', 3);

    expect(onEvict).toHaveBeenCalledTimes(1);
    expect(onEvict).toHaveBeenCalledWith('a', 1);
  });

  it('should support checking key existence with has()', () => {
    const lru = new SimpleLRU<string, number>(2);
    lru.set('a', 1);

    expect(lru.has('a')).toBe(true);
    expect(lru.has('b')).toBe(false);
  });

  it('should not update MRU order when using has()', () => {
    const lru = new SimpleLRU<string, number>(2);
    lru.set('a', 1);
    lru.set('b', 2);

    // Checking 'a' with has() should NOT update its MRU position
    expect(lru.has('a')).toBe(true);

    // Evicts 'a' because 'b' was inserted later and 'a' was not updated by has()
    lru.set('c', 3);

    expect(lru.get('a')).toBeUndefined();
    expect(lru.get('b')).toBe(2);
    expect(lru.get('c')).toBe(3);
  });

  it('should delete keys from cache and return true if key existed', () => {
    const lru = new SimpleLRU<string, number>(2);
    lru.set('a', 1);

    expect(lru.delete('a')).toBe(true);
    expect(lru.delete('a')).toBe(false);
    expect(lru.get('a')).toBeUndefined();
    expect(lru.size).toBe(0);
  });

  it('should clear cache completely when clear() is called', () => {
    const lru = new SimpleLRU<string, number>(2);
    lru.set('a', 1);
    lru.set('b', 2);

    lru.clear();

    expect(lru.size).toBe(0);
    expect(lru.get('a')).toBeUndefined();
    expect(lru.get('b')).toBeUndefined();
  });

  it('should support iterators for keys, values, and entries', () => {
    const lru = new SimpleLRU<string, number>(3);
    lru.set('a', 1);
    lru.set('b', 2);
    lru.set('c', 3);

    // Access 'b' to change order: LRU -> MRU is now a, c, b
    lru.get('b');

    expect([...lru.keys()]).toEqual(['a', 'c', 'b']);
    expect([...lru.values()]).toEqual([1, 3, 2]);
    expect([...lru.entries()]).toEqual([
      ['a', 1],
      ['c', 3],
      ['b', 2],
    ]);
    expect([...lru]).toEqual([
      ['a', 1],
      ['c', 3],
      ['b', 2],
    ]);
  });
});
