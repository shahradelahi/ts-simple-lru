import { SimpleLRUOptions } from './typings';

export * from './typings';

/**
 * A fast, lightweight, and type-safe Least Recently Used (LRU) cache.
 * Implements standard Map-like behavior with auto-eviction of oldest items.
 */
export class SimpleLRU<K, V> {
  readonly #maxSize: number;
  #cache = new Map<K, V>();
  #options: SimpleLRUOptions<K, V>;

  constructor(maxSize: number, options: SimpleLRUOptions<K, V> = {}) {
    if (typeof maxSize !== 'number' || maxSize <= 0 || !Number.isInteger(maxSize)) {
      throw new TypeError('maxSize must be a positive integer');
    }
    this.#maxSize = maxSize;
    this.#options = options;
  }

  /**
   * Returns the current number of elements in the cache.
   */
  get size(): number {
    return this.#cache.size;
  }

  /**
   * Returns the maximum capacity of the cache.
   */
  get maxSize(): number {
    return this.#maxSize;
  }

  /**
   * Retrieves an item from the cache.
   * If found, the item is moved to the most recently used (MRU) position.
   */
  get(key: K): V | undefined {
    const value = this.#cache.get(key);
    if (value !== undefined) {
      this.#cache.delete(key);
      this.#cache.set(key, value);
    }
    return value;
  }

  /**
   * Adds or updates a key-value pair in the cache.
   * If the cache is full, the least recently used (LRU) item is evicted.
   */
  set(key: K, value: V): void {
    if (this.#cache.has(key)) {
      this.#cache.delete(key);
    } else if (this.#cache.size >= this.#maxSize) {
      const lruKey = this.#cache.keys().next().value;
      if (lruKey !== undefined) {
        const lruValue = this.#cache.get(lruKey);
        this.#cache.delete(lruKey);
        if (this.#options.onEvict && lruValue !== undefined) {
          this.#options.onEvict(lruKey, lruValue);
        }
      }
    }
    this.#cache.set(key, value);
  }

  /**
   * Checks if a key exists in the cache without updating its insertion order.
   */
  has(key: K): boolean {
    return this.#cache.has(key);
  }

  /**
   * Deletes a key from the cache.
   * Returns true if the key existed and was deleted, false otherwise.
   */
  delete(key: K): boolean {
    return this.#cache.delete(key);
  }

  /**
   * Clears all items in the cache.
   */
  clear(): void {
    this.#cache.clear();
  }

  /**
   * Returns an iterable of keys in the cache, ordered from least recently used (LRU) to most recently used (MRU).
   */
  keys(): IterableIterator<K> {
    return this.#cache.keys();
  }

  /**
   * Returns an iterable of values in the cache, ordered from least recently used (LRU) to most recently used (MRU).
   */
  values(): IterableIterator<V> {
    return this.#cache.values();
  }

  /**
   * Returns an iterable of [key, value] pairs, ordered from least recently used (LRU) to most recently used (MRU).
   */
  entries(): IterableIterator<[K, V]> {
    return this.#cache.entries();
  }

  /**
   * Default iterator for the cache, returning [key, value] pairs.
   */
  [Symbol.iterator](): IterableIterator<[K, V]> {
    return this.#cache.entries();
  }
}
