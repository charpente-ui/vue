---
description: "CTextarea — a native Vue 3 textarea with the same generated id, label wiring, v-model modifiers and custom rules as CInput."
---

# Textarea

A native textarea with the same wiring as [`CInput`](/components/input): a generated id, automatic label linking and the
`v-model` modifiers.

```ts
import { CTextarea } from '@charpente-ui/vue';
```

## Examples

### Basic

<script setup>
import Basic from '../demos/textarea-basic.vue';
import Validation from '../demos/textarea-validation.vue';
</script>

<Demo><Basic/></Demo>

<<< ../demos/textarea-basic.vue

### Validation

`required`, `minlength` and `maxlength` are native constraints: inside a `<CForm validate>`, the browser checks them and
`CSupportingText` shows its localized message. See the [validation guide](/guide/validation).

<Demo><Validation/></Demo>

<<< ../demos/textarea-validation.vue

## API Reference

### Props

| Prop   | Type                                            | Default | Description                                                  |
|--------|-------------------------------------------------|---------|--------------------------------------------------------------|
| `rule` | `ValidationRule<string \| number \| undefined>` | —       | See [Rules of your own](/guide/validation#rules-of-your-own) |

### Model

| Binding   | Type                       | Default | Description                                                                        |
|-----------|----------------------------|---------|------------------------------------------------------------------------------------|
| `v-model` | `string \| number \| null` | —       | Supports the `.trim`, `.number` and `.lazy` modifiers. `null` shows an empty field |

Each modifier is opt-in and behaves exactly as on [`CInput`](/components/input#model), where they are described in
full: a plain `v-model` touches nothing, and a modifier changes what your app receives, never what the user is typing.

::: tip
`.lazy` is the useful one here: it updates the model on `change` rather than on every keystroke, which matters far
more on a long text field than on a single-line input.
:::

### Attributes

All of them land on the `<textarea>`: `rows`, `cols`, `maxlength`, `required`, `placeholder`, `class`… An explicit `id`,
`aria-describedby` or `aria-invalid` wins over the generated one.

### Exposed

| Property | Type                          | Description                              |
|----------|-------------------------------|------------------------------------------|
| `el`     | `HTMLTextAreaElement \| null` | The `<textarea>`, through a template ref |

```vue
<CTextarea ref="control"/>
```

```js
const control = useTemplateRef('control');

control.value?.el?.focus();
```

## Accessibility

### Keyboard

| Key               | Behavior                                                       |
|-------------------|----------------------------------------------------------------|
| <kbd>Tab</kbd>    | Moves focus in and out; it does **not** insert a tab character |
| <kbd>Enter</kbd>  | Inserts a line break; it does not submit the form              |
| Text editing keys | Native, unmodified                                             |
