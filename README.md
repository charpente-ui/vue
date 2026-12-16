# Charpente UI

[![npm version](https://img.shields.io/npm/v/@charpente-ui/vue?style=flat-square)](https://www.npmjs.com/package/@charpente-ui/vue)
[![npm downloads](https://img.shields.io/npm/dm/@charpente-ui/vue?style=flat-square)](https://www.npmjs.com/package/@charpente-ui/vue)
[![License](https://img.shields.io/npm/l/@charpente-ui/vue?style=flat-square)](https://github.com/charpente-ui/vue/blob/main/LICENSE.md)
[![Docs](https://img.shields.io/badge/docs-charpente.frontfactory.dev-blue?style=flat-square)](https://charpente.frontfactory.dev/guide/introduction)

<p align="center">
  <img src=".github/banner.svg" alt="Charpente UI"/>
</p>

Headless, unstyled Vue 3 components for accessible forms. Charpente provides the frame — HTML structure, `v-model`,
`for`/`id` wiring and native validation — and you bring the paint: Tailwind, CSS Modules or plain CSS.

- **Zero CSS.** Nothing to override: every class you pass lands on the native element.
- **Native HTML.** `type`, `placeholder`, `required` and every other attribute pass straight through.
- **Wired for you.** Labels, hints and error messages are linked to their control with generated, SSR-safe ids.
- **Native validation.** Browser-localized messages, custom rules and async checks, without a validation library.
- **Smart models.** Checkbox arrays, indeterminate state, shared radio names and file lists work with `v-model`.

## Installation

```shell
npm install @charpente-ui/vue
```

| Requirement | Constraint                                                                         |
|-------------|------------------------------------------------------------------------------------|
| Vue         | **3.5 or newer**: ids are built on Vue's own `useId()`                             |
| Modules     | **ESM only**: a single `import` entry, no CommonJS build                           |
| Node        | **22.22.2 or newer**, declared in `engines`: npm and pnpm warn on an older Node    |

See [Requirements](https://charpente.frontfactory.dev/guide/introduction#requirements) for what happens on an older Vue.

## Quick start

```vue
<script setup>
    import { ref } from 'vue';
    import { CForm, CField, CLabel, CInput, CSupportingText, CButton } from '@charpente-ui/vue';

    const email = ref('');

    function onSubmit() {
        // Only called once the form passes native validation.
    }
</script>

<template>
    <CForm validate @submit="onSubmit">
        <CField class="form-group">
            <CLabel>Email address</CLabel>
            <CInput v-model="email" type="email" required class="input"/>
            <CSupportingText validation>We never share your email.</CSupportingText>
        </CField>

        <CButton type="submit" class="btn-primary">Subscribe</CButton>
    </CForm>
</template>
```

The label, the hint and the browser's error message are linked to the input, and the page does not reload on submit.

[![Open in StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/~/github.com/charpente-ui/vue)

## Components

| Component                                                                          | What it handles                                                     |
|------------------------------------------------------------------------------------|---------------------------------------------------------------------|
| [`CButton`](https://charpente.frontfactory.dev/components/button)                  | Polymorphic: renders a `button`, a link or any component via `as`   |
| [`CCheckbox`](https://charpente.frontfactory.dev/components/checkbox)              | Boolean or array model, indeterminate state                         |
| [`CCheckboxGroup`](https://charpente.frontfactory.dev/components/checkbox)         | Shared `v-model` and opt-in `name` across checkboxes, in a fieldset |
| [`CField`](https://charpente.frontfactory.dev/components/field)                    | Links a label, a control and its hints through a shared id          |
| [`CFile`](https://charpente.frontfactory.dev/components/file)                      | Reactive `FileList` with `v-model`                                  |
| [`CForm`](https://charpente.frontfactory.dev/components/form)                      | Prevents the reload, with opt-in native validation                  |
| [`CInput`](https://charpente.frontfactory.dev/components/input)                    | Generated id, `v-model`, full attribute pass-through                |
| [`CLabel`](https://charpente.frontfactory.dev/components/label)                    | Points `for` at the field's control                                 |
| [`CRadio`](https://charpente.frontfactory.dev/components/radio)                    | Native radio input with `v-model`                                   |
| [`CRadioGroup`](https://charpente.frontfactory.dev/components/radio)               | Shared `v-model` and `name` across radios, in a fieldset            |
| [`CSelect`](https://charpente.frontfactory.dev/components/select)                  | Single and multiple selection, options and option groups            |
| [`CSupportingText`](https://charpente.frontfactory.dev/components/supporting-text) | Hint or error text linked through `aria-describedby`                |
| [`CTextarea`](https://charpente.frontfactory.dev/components/textarea)              | Generated id and `v-model`                                          |

## Documentation

Guides, API reference and a live demo for every component on
**[charpente.frontfactory.dev](https://charpente.frontfactory.dev)**:

- [Introduction](https://charpente.frontfactory.dev/guide/introduction): what headless means here, and what it is not
- [Getting started](https://charpente.frontfactory.dev/guide/getting-started): install, first form, SSR, TypeScript
- [Comparison](https://charpente.frontfactory.dev/guide/comparison): against headless widgets, form frameworks and styled libraries
- [Ids](https://charpente.frontfactory.dev/guide/ids): the `for`/`id` cascade, the `cui-` prefix, taking it over
- [Native validation](https://charpente.frontfactory.dev/guide/validation): `validate`, custom rules, async checks
- [Accessibility](https://charpente.frontfactory.dev/guide/accessibility): what the platform does, what is left to you
- [Wrapping components](https://charpente.frontfactory.dev/guide/wrapping): building your own `<AppInput>`

## Contributing

```shell
npm install
npm run dev            # playground
npm run docs:dev       # documentation site
npm run lint
npm run test:all       # unit tests with coverage, then Playwright e2e
```

Commits follow [Conventional Commits](https://www.conventionalcommits.org/): they drive the release.

## License

[MIT](LICENSE.md)
