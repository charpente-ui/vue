---
description: "Install @charpente-ui/vue with npm, pnpm, yarn or bun, then build your first accessible, natively validated Vue 3 form in a few lines."
---

# Getting started

Install the package, then build an accessible form with native validation in a few lines.

## Install

::: code-group

```sh [npm]
npm install @charpente-ui/vue
```

```sh [pnpm]
pnpm add @charpente-ui/vue
```

```sh [yarn]
yarn add @charpente-ui/vue
```

```sh [bun]
bun add @charpente-ui/vue
```

:::

::: warning Vue 3.5 or newer
The library builds its ids on Vue's own `useId()`, added in 3.5, and declares `vue` as a peer dependency on `^3.5.0`.
On an older Vue, npm stops the install with an `ERESOLVE` conflict, while pnpm and yarn only warn. Force past that
warning and the failure resurfaces at mount, as `useId is not a function` — so upgrade Vue rather than silence it.
Check what you have with `npm ls vue`. See [Requirements](/guide/introduction#requirements).
:::

The package is **ESM only**: it ships a single `import` entry, no CommonJS build. Vite, Nuxt, Webpack 5 and modern
bundlers handle that natively; a setup that still resolves through `require()` will not load it.

It also declares Node **22.22.2 or newer** in `engines`: on an older Node, npm warns with `EBADENGINE` and pnpm
warns too; only `engine-strict` turns that into a failure. The floor concerns your tooling, not the browser.

## Your first form

Every component is a named export, prefixed with `C`. Import only what you use: the build is ESM and tree-shakeable.

<script setup>
import Demo from '../demos/form-validation.vue';
</script>

<Demo/>

<<< ../demos/form-validation.vue

That form does four things you did not write:

1. [`CField`](/components/field) generates one id, gives it to the `<label>` as `for` and to the `<input>` as `id`.
2. [`CSupportingText`](/components/supporting-text) registers itself, and the input's `aria-describedby` points at it.
3. [`validate`](/guide/validation) suppresses the browser's error bubbles and blocks `submit` until the form is valid,
   focusing the first invalid control.
4. After a rejected submit, `CSupportingText validation` swaps its content for the browser's own localized message,
   and swaps it back as soon as the value becomes valid.

[`CField`](/components/field) is the piece that removes the most boilerplate, and the one worth reading next: it
generates the id, hands it to the label and the control, collects the hints that describe them, and exposes the
invalid state for you to style.

## Styling

Nothing is styled. Pass `class`, `style` or anything else, and it lands on the native element:

```vue
<CInput v-model="email" class="rounded border px-3 py-2"/>
```

There is no wrapper element to fight and no specificity to beat, because the library ships no CSS at all.

## Server-side rendering

Ids are generated with Vue's `useId()`, which is SSR-safe by design: the server and the client produce the same id for
the same component, so `for`/`id` pairs survive hydration without a mismatch warning. Nothing else in the library
touches the DOM during setup.

```
<label for="cui-v-0">   <!-- identical on the server and in the browser -->
```

`aria-describedby` is the exception: it reaches a control on hydration rather than in the server HTML.
[Ids › Server-side rendering](/guide/ids#server-side-rendering) explains why, and how to have it from the start.

Nuxt needs no plugin and no configuration — import the components where you use them.

## TypeScript

Types are generated from source and shipped with the package. The exported helper types are the ones
[`CSelect`](/components/select) needs for its `options` prop, and the ones behind
[custom rules](/guide/validation#rules-of-your-own):

```ts
import type { SelectOption, SelectOptionGroup, SelectOptionItem } from '@charpente-ui/vue';
import type { ValidatableElement, ValidationRule } from '@charpente-ui/vue';
```
