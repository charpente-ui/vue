---
description: "CLabel — a headless Vue 3 label that finds its for attribute from the surrounding CField, or takes an explicit id when used alone."
---

# Label

A label that finds its `for` on its own inside a [`CField`](/components/field), or takes an explicit one when used
alone.

```ts
import { CLabel } from '@charpente-ui/vue';
```

## Examples

<script setup>
import Basic from '../demos/label-basic.vue';
</script>

### Inside a field

Drop `for` entirely — the label injects the field id.

```vue
<CField>
    <CLabel>Email</CLabel>
    <CInput v-model="email" type="email"/>
</CField>
```

### Standalone

Outside a field, point it at an id yourself.

<Demo><Basic/></Demo>

<<< ../demos/label-basic.vue

## API Reference

### Props

| Prop  | Type     | Default | Description                                                               |
|-------|----------|---------|---------------------------------------------------------------------------|
| `for` | `string` | —       | Target id. Wins over the field id; omitted or empty, the field id is used |

### Slots

| Slot      | Description         |
|-----------|---------------------|
| `default` | The label's content |

### Attributes

All of them land on the `<label>`. Only `for` is a prop, because the component has to fall back to the injected field
id when you omit it.

### Exposed

| Property | Type                       | Description                           |
|----------|----------------------------|---------------------------------------|
| `el`     | `HTMLLabelElement \| null` | The `<label>`, through a template ref |

```vue
<CLabel ref="control"/>
```

```js
const control = useTemplateRef('control');

control.value?.el?.scrollIntoView();
```

## Accessibility

A correctly associated label does two things: it names the control for assistive technology, and it makes the label
itself a click target that focuses the control. Both come from `for` matching an `id` — which is the entire reason
[`CField`](/components/field) exists.

::: warning
Never use `CLabel` to name a `<fieldset>`: see [Naming the group](/components/checkbox#naming-the-group). A `CLabel`
that neither wraps its control, nor has a `for` naming one, nor sits in a `CField` next to one labels nothing — inside a
group, or in a `CField` wrapping a whole group; a warning is logged in development.
:::
