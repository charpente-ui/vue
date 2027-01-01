---
description: CForm — a Vue 3 form that stops the page reload and turns the browser's native validation into state you can display.
---

# Form

A form that never reloads the page, and can turn the browser's own validation into messages you display yourself.

```ts
import { CForm } from '@charpente-ui/vue';
```

## Examples

<script setup>
import Validation from '../demos/form-validation.vue';
</script>

### Native validation

<Demo><Validation/></Demo>

<<< ../demos/form-validation.vue

`validate` suppresses the native bubbles, blocks `submit` until the form is valid, focuses the first invalid control,
and reveals errors only after the first attempt — then keeps them up to date live. Full behavior in the
[validation guide](/guide/validation).

::: warning
A submit button carrying `formnovalidate` skips validation for its own submission, so it is the one case where
`submit` fires on an invalid form — read `event.submitter` if the two paths must differ. That is the "save draft"
button, [demonstrated in the guide](/guide/validation#the-save-draft-escape-hatch).
:::

## API Reference

### Props

| Prop       | Type      | Default | Description                                                                                          |
|------------|-----------|---------|------------------------------------------------------------------------------------------------------|
| `validate` | `boolean` | `false` | Suppress the native bubbles, block `submit` until the form is valid, focus the first invalid control |

### Slots

| Slot      | Description        |
|-----------|--------------------|
| `default` | The form's content |

### Events

| Event            | Payload       | When                                                                    |
|------------------|---------------|-------------------------------------------------------------------------|
| `submit`         | `SubmitEvent` | The form was submitted; with `validate`, only once it passes validation |
| `invalid-submit` | `SubmitEvent` | `validate` refused the submission                                       |

`preventDefault()` is always called for you — with or without `validate`, the page never reloads.

`invalid-submit` is how the app learns a submission was blocked. Focus already moves to the first invalid control, but
nothing else happens: the event is where an error summary, an analytics call or a scroll belongs.

```vue
<CForm validate @submit="save" @invalid-submit="trackFailure">
```

It is named `invalid-submit` rather than `invalid` so that `@invalid` keeps reaching the DOM: a declared emit is taken
out of `$attrs`, and a native event name is not the library's to take.

### Attributes

All of them land on the `<form>`: `autocomplete`, `name`, `class`… An explicit `id` wins over the generated one.
`novalidate` is set for you when `validate` is on,
so the browser's bubbles never appear. Passing `novalidate` yourself, or `noValidate`, keeps it, which is how you
turn the native constraints off without opting into `validate`; `:novalidate="false"` is the way to remove it again.

::: warning `action`, `method` and `target` are inert.
They are rendered on the `<form>`, but `CForm` calls `preventDefault()` on every submission, so the browser never
navigates and never posts. Submitting is your handler's job — `fetch` in `@submit`.

That rules out a form that works without JavaScript. If you need one, use a plain `<form action=…>`: the rest of the
library has no such constraint, and `CField`, `CLabel` and `CSupportingText` wire themselves inside it exactly the
same — [`CField` listens on its own wrapper](/guide/validation#under-the-hood) and finds the owning form by itself.
:::

### Exposed

| Property | Type                      | Description                          |
|----------|---------------------------|--------------------------------------|
| `el`     | `HTMLFormElement \| null` | The `<form>`, through a template ref |

```vue
<CForm ref="control"/>
```

```js
const control = useTemplateRef('control');

control.value?.el?.reset();
```

## Accessibility

### Keyboard

| Key              | Behavior                                                            |
|------------------|---------------------------------------------------------------------|
| <kbd>Enter</kbd> | Submits from any text field (implicit submission), as in plain HTML |

With `validate`, an invalid submission moves focus to the first invalid control rather than silently doing nothing —
which is what a keyboard or screen-reader user needs to know where the problem is.
