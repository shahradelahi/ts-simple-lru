<h1 align="center">
  <sup>@se-oss/simple-lru</sup>
  <br>
  <a href="https://github.com/shahradelahi/ts-simple-lru/actions/workflows/ci.yml"><img src="https://github.com/shahradelahi/ts-simple-lru/actions/workflows/ci.yml/badge.svg?branch=main&event=push" alt="CI"></a>
  <a href="https://www.npmjs.com/package/@se-oss/simple-lru"><img src="https://img.shields.io/npm/v/@se-oss/simple-lru.svg" alt="NPM Version"></a>
  <a href="/LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg?style=flat" alt="MIT License"></a>
  <a href="https://bundlephobia.com/package/@se-oss/simple-lru"><img src="https://img.shields.io/bundlephobia/minzip/@se-oss/simple-lru" alt="npm bundle size"></a>
  <a href="https://packagephobia.com/result?p=@se-oss/simple-lru"><img src="https://packagephobia.com/badge?p=@se-oss/simple-lru" alt="Install Size"></a>
</h1>

_@se-oss/simple-lru_ is a fast, lightweight, and type-safe Least Recently Used (LRU) cache. It implements standard Map-like behavior with auto-eviction of oldest items.

---

- [Installation](#-installation)
- [Usage](#-usage)
- [Documentation](#-documentation)
- [Contributing](#-contributing)
- [License](#license)

## 📦 Installation

```bash
pnpm add @se-oss/simple-lru
```

<details>
<summary>Install using your favorite package manager</summary>

**npm**

```bash
npm install @se-oss/simple-lru
```

**yarn**

```bash
yarn add @se-oss/simple-lru
```

</details>

## 📖 Usage

### Basic Usage

```ts
import { SimpleLRU } from '@se-oss/simple-lru';

const cache = new SimpleLRU<string, number>(100);

cache.set('key', 42);
console.log(cache.get('key')); // 42
```

### Eviction Callback

```ts
const cache = new SimpleLRU<string, number>(2, {
  onEvict(key, value) {
    console.log(`Evicted: ${key} = ${value}`);
  },
});

cache.set('a', 1);
cache.set('b', 2);
cache.set('c', 3); // Evicts 'a' and calls onEvict('a', 1)
```

### Checking Existence

Check if a key exists in the cache without updating its insertion order.

```ts
if (cache.has('key')) {
  // ...
}
```

### Iteration

Standard iterator support, ordered from least recently used (LRU) to most recently used (MRU).

```ts
for (const [key, value] of cache) {
  console.log(key, value);
}
```

## 📚 Documentation

For all configuration options, please see [the API docs](https://www.jsdocs.io/package/@se-oss/simple-lru).

## 🤝 Contributing

Want to contribute? Awesome! To show your support is to star the project, or to raise issues on [GitHub](https://github.com/shahradelahi/ts-simple-lru).

Thanks again for your support, it is much appreciated! 🙏

## License

[MIT](/LICENSE) © [Shahrad Elahi](https://github.com/shahradelahi) and [contributors](https://github.com/shahradelahi/ts-simple-lru/graphs/contributors).
