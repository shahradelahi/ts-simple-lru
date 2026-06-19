/**
 * Options for configuring the SimpleLRU cache.
 */
export interface SimpleLRUOptions<K, V> {
  /**
   * Callback invoked when an item is evicted from the cache.
   */
  onEvict?: (key: K, value: V) => void;
}
