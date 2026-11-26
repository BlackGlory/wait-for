# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

## [0.9.0](https://github.com/BlackGlory/wait-for/compare/v0.8.5...v0.9.0) (2026-11-26)


### ⚠ BREAKING CHANGES

* `@blackglory/structures` and `rxjs` now become peer dependencies.

* upgrade dependencies ([210e010](https://github.com/BlackGlory/wait-for/commit/210e010047e2fcde3a825f9f6d9ec4a3ec2279d6))

### [0.8.5](https://github.com/BlackGlory/wait-for/compare/v0.8.4...v0.8.5) (2026-02-20)


### Features

* **wait-for-all-macrotasks-processed:** await `setImmediate` and `setTimeout(0)` at the same time ([3bf298c](https://github.com/BlackGlory/wait-for/commit/3bf298c20556c418f180b1ccffb49c777a0a69b3))


### Bug Fixes

* **wait-for-attached, wait-for-detached:** filter predicates ([835e54c](https://github.com/BlackGlory/wait-for/commit/835e54c0f9a209a9d8edbc2ce3bfca41e8c10faa))

### [0.8.4](https://github.com/BlackGlory/wait-for/compare/v0.8.3...v0.8.4) (2025-11-30)


### Features

* es2022 => es2020 ([4c00302](https://github.com/BlackGlory/wait-for/commit/4c00302f0071d4d1e750e3a32939eebf845eafd5))

### [0.8.3](https://github.com/BlackGlory/wait-for/compare/v0.8.2...v0.8.3) (2025-11-26)


### Features

* add `waitForSchedule` ([20e9e81](https://github.com/BlackGlory/wait-for/commit/20e9e811f9587a7577b229ca0a9e946eb1c226d9))

### [0.8.2](https://github.com/BlackGlory/wait-for/compare/v0.8.1...v0.8.2) (2025-10-31)

### [0.8.1](https://github.com/BlackGlory/wait-for/compare/v0.8.0...v0.8.1) (2025-02-14)


### Features

* add `waitForVideoFrameCallback` ([8cf3ee9](https://github.com/BlackGlory/wait-for/commit/8cf3ee96b8457ae260671eab3268342c570f68ae))

## [0.8.0](https://github.com/BlackGlory/wait-for/compare/v0.7.4...v0.8.0) (2025-01-20)


### ⚠ BREAKING CHANGES

* - Node.js v16 => Node.js v22
- ES2018 => ES2022

### Features

* add `waitForIdleCallback`, `waitForAnimationFrame` ([f7f5db4](https://github.com/BlackGlory/wait-for/commit/f7f5db47d43500eaf0b5f46a38d2bea2867a7269))


* upgrade dependencies ([35cbe3f](https://github.com/BlackGlory/wait-for/commit/35cbe3fd157f963e0d6b1223492953619310d5e9))

### [0.7.4](https://github.com/BlackGlory/wait-for/compare/v0.7.3...v0.7.4) (2023-06-11)


### Bug Fixes

* export src ([50f0b23](https://github.com/BlackGlory/wait-for/commit/50f0b230dc2be9794b237fedc30c268d3f19199b))

### [0.7.3](https://github.com/BlackGlory/wait-for/compare/v0.7.2...v0.7.3) (2023-03-18)

### [0.7.2](https://github.com/BlackGlory/wait-for/compare/v0.7.1...v0.7.2) (2023-03-18)

### [0.7.1](https://github.com/BlackGlory/wait-for/compare/v0.7.0...v0.7.1) (2023-03-10)


### Features

* add the optional parameter `signal` ([a64e2cf](https://github.com/BlackGlory/wait-for/commit/a64e2cf7c41ea8049298863d43b8f2e0551c8069))

## [0.7.0](https://github.com/BlackGlory/wait-for/compare/v0.6.0...v0.7.0) (2023-03-08)


### ⚠ BREAKING CHANGES

* CommonJS => ESM

* upgrade dependencies ([4e1fb3e](https://github.com/BlackGlory/wait-for/commit/4e1fb3e9e0759e1894d8b0a1ac596507842ba2a7))

## [0.6.0](https://github.com/BlackGlory/wait-for/compare/v0.5.3...v0.6.0) (2022-11-19)


### ⚠ BREAKING CHANGES

* The minimum version of Node.js is 16

### Bug Fixes

* the signature of `waitForEventEmitter` ([723d15c](https://github.com/BlackGlory/wait-for/commit/723d15c23e254c287adc407cb7035336fec58857))


* upgrade dependencies ([e3fb84c](https://github.com/BlackGlory/wait-for/commit/e3fb84ca444bbdafca3dcf6bc724a35871f0ef96))

### [0.5.3](https://github.com/BlackGlory/wait-for/compare/v0.5.2...v0.5.3) (2022-11-01)


### Features

* add `signal` parameters ([b22d4fa](https://github.com/BlackGlory/wait-for/commit/b22d4fa03b62fe0c63015f0f3ebc952dbb22fe98))

### [0.5.2](https://github.com/BlackGlory/wait-for/compare/v0.5.1...v0.5.2) (2022-11-01)

### [0.5.1](https://github.com/BlackGlory/wait-for/compare/v0.5.0...v0.5.1) (2022-06-09)


### Features

* add waitForAllMacrotasksProcessed, waitForAllMicrotasksProcessed ([2ab3882](https://github.com/BlackGlory/wait-for/commit/2ab388225c230aa03e356d3bf6bf1d91ec045fdd))

## [0.5.0](https://github.com/BlackGlory/wait-for/compare/v0.4.4...v0.5.0) (2022-06-08)


### ⚠ BREAKING CHANGES

* waitForEventEmitter, waitForEventTarget were rewritten

### Features

* add waitForEmitter ([07846e9](https://github.com/BlackGlory/wait-for/commit/07846e9ba7958340f9638d519eddedf8360959f6))
* rewrite waitForEventEmitter, waitForEventTarget ([cbe0002](https://github.com/BlackGlory/wait-for/commit/cbe0002aa72000b58f5ea174669e71385973a5fb))

### [0.4.4](https://github.com/BlackGlory/wait-for/compare/v0.4.3...v0.4.4) (2022-03-09)


### Features

* add waitForComplete, waitForInteractiveOrComplete ([1ab39a6](https://github.com/BlackGlory/wait-for/commit/1ab39a6f1b56a290fc761b9fb76ae6361a3c3baa))

### [0.4.3](https://github.com/BlackGlory/wait-for/compare/v0.4.2...v0.4.3) (2022-02-25)


### Features

* improve waitForFunction ([933051d](https://github.com/BlackGlory/wait-for/commit/933051de2b611dba641c64c1e64ac1ce468a9035))

### [0.4.2](https://github.com/BlackGlory/wait-for/compare/v0.4.1...v0.4.2) (2022-01-06)

### [0.4.1](https://github.com/BlackGlory/wait-for/compare/v0.4.0...v0.4.1) (2021-12-17)

## [0.4.0](https://github.com/BlackGlory/wait-for/compare/v0.3.5...v0.4.0) (2021-12-16)


### ⚠ BREAKING CHANGES

* - The minimum version is Node.js v16

* upgrade dependencies ([290ae7a](https://github.com/BlackGlory/wait-for/commit/290ae7a0c01910f14d83f2f9df5f6a604082c348))

### [0.3.5](https://github.com/BlackGlory/wait-for/compare/v0.3.4...v0.3.5) (2021-12-05)

### [0.3.4](https://github.com/BlackGlory/wait-for/compare/v0.3.3...v0.3.4) (2021-10-14)

### [0.3.3](https://github.com/BlackGlory/wait-for/compare/v0.3.2...v0.3.3) (2021-07-13)

### [0.3.2](https://github.com/BlackGlory/wait-for/compare/v0.3.1...v0.3.2) (2021-05-17)

### [0.3.1](https://github.com/BlackGlory/wait-for/compare/v0.3.0...v0.3.1) (2021-05-16)

## [0.3.0](https://github.com/BlackGlory/wait-for/compare/v0.2.13...v0.3.0) (2021-04-24)


### ⚠ BREAKING CHANGES

* - rename `waitForSelectorAttached` =>
`waitForElementsMatchingSelectorAttacked`
- rename `waitForSelectorDetached` =>
`waitForAllElementsMatchingSelectorDetached`

* use @blackglory/observe ([a9f07b9](https://github.com/BlackGlory/wait-for/commit/a9f07b9be9d9011be3522b7c5f00d7bf25e81fcb))

### [0.2.13](https://github.com/BlackGlory/wait-for/compare/v0.2.12...v0.2.13) (2021-04-24)

### [0.2.12](https://github.com/BlackGlory/wait-for/compare/v0.2.11...v0.2.12) (2021-03-27)

### [0.2.11](https://github.com/BlackGlory/wait-for/compare/v0.2.10...v0.2.11) (2021-03-17)

### [0.2.10](https://github.com/BlackGlory/wait-for/compare/v0.2.9...v0.2.10) (2021-03-08)

### [0.2.9](https://github.com/BlackGlory/wait-for/compare/v0.2.8...v0.2.9) (2021-02-25)

### [0.2.8](https://github.com/BlackGlory/wait-for/compare/v0.2.7...v0.2.8) (2021-02-04)

### [0.2.7](https://github.com/BlackGlory/wait-for/compare/v0.2.6...v0.2.7) (2021-02-03)

### [0.2.6](https://github.com/BlackGlory/wait-for/compare/v0.2.5...v0.2.6) (2021-01-20)


### Bug Fixes

* scripts ([d6ab6ae](https://github.com/BlackGlory/wait-for/commit/d6ab6ae5f0c13c987510ebcd1f2f9c381bc3837d))

### [0.2.5](https://github.com/BlackGlory/wait-for/compare/v0.2.4...v0.2.5) (2021-01-20)

### [0.2.4](https://github.com/BlackGlory/wait-for/compare/v0.2.3...v0.2.4) (2021-01-16)

### [0.2.3](https://github.com/BlackGlory/wait-for/compare/v0.2.2...v0.2.3) (2021-01-15)


### Bug Fixes

* esm bundle ([20b9c3c](https://github.com/BlackGlory/wait-for/commit/20b9c3caf996f84c22d4aaecee45e2242d2c8dc0))

### [0.2.2](https://github.com/BlackGlory/wait-for/compare/v0.2.1...v0.2.2) (2021-01-04)

### [0.2.1](https://github.com/BlackGlory/wait-for/compare/v0.2.0...v0.2.1) (2020-11-18)

## [0.2.0](https://github.com/BlackGlory/wait-for/compare/v0.1.5...v0.2.0) (2020-11-18)


### ⚠ BREAKING CHANGES

* waitForEvent => waitForEventTarget

### Features

* add waitForEventEmitter ([5dfee62](https://github.com/BlackGlory/wait-for/commit/5dfee62ccc2173008712bc5554f98b28b8d6cd51))

### [0.1.5](https://github.com/BlackGlory/wait-for/compare/v0.1.4...v0.1.5) (2020-10-10)
