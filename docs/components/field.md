---
description: CField — wraps a label, a control and its supporting text, linking them through one generated id with no manual wiring.
---

# Field

The wrapper that links a label, a control and its hints through one generated id, with no manual wiring.

```ts
import { CField } from '@charpente-ui/vue';
```

Inside a field, three things are wired for you:

- the `CLabel` points at the control (`for`/`id`);
- every `CSupportingText` is referenced by the control's `aria-describedby`;
- a control the browser rejects gets `aria-invalid`.

`CField` itself is a plain `<div>`: it places nothing and styles nothing, so the layout is yours.

## Examples

<script setup>
import Basic from '../demos/field-basic.vue';
import SupportingText from '../demos/field-supporting-text.vue';
import Slot from '../demos/field-slot.vue';
import Configurations from '../demos/field-configurations.vue';
import Foreign from '../demos/field-foreign-control.vue';
</script>

### Label, control and hint

Click the label and the input takes focus. A screen reader reads the hint as part of the control.

<Demo><Basic/></Demo>

<<< ../demos/field-basic.vue

### Hints that come and go

Any number of `CSupportingText` can live in the same field. `aria-describedby` lists them in document order and follows
them as they mount and unmount.

<Demo><SupportingText/></Demo>

<<< ../demos/field-supporting-text.vue

### Reading the invalid state

Inside a [`CForm validate`](/components/form), `CSupportingText validation` shows the browser's message while the
control is invalid, and its own content otherwise. The message needs nothing from the field: it is already wired.

What `CField` never does is apply a class of its own. When something else must react — a label, an icon, a border —
it hands you the state through its default slot: `invalid` and `message`.

<Demo><Slot/></Demo>

<<< ../demos/field-slot.vue

The control carries `aria-invalid="true"` while it fails, and the field's wrapper carries `data-invalid` at the same
time, so plain CSS reaches both without any slot:

```css
.field[data-invalid] label {
    color: crimson;
}
```

With Tailwind, mark the field as a `group` and use the `group-data-invalid:` variant:

```vue
<CField class="group">
    <CLabel class="group-data-invalid:text-red-600">Email</CLabel>
    <CInput v-model="email" type="email" required/>
</CField>
```

`data-invalid` is empty while the error shows and absent otherwise; one you set yourself wins. A `CField` wrapping a
single item of a group never carries it: the group's `<fieldset>` does.

Without the attribute, CSS alone gets there too: `:has()` lets the wrapper react to the control's own `aria-invalid`,
which is set at the same moment.

```css
.field:has([aria-invalid='true']) label {
    color: crimson;
}
```

In Tailwind, that is the `has-[[aria-invalid=true]]:` variant on the field. `data-invalid` is simply the shorter way
to write it.

Slot props are available to everything written inside the slot, but a component does not receive them unless you pass
`invalid` and `message` as props. The [validation guide](/guide/validation) covers the rest.

### Checkbox, switch, radio and lists

A checkbox puts the control before its label. A switch is a `CCheckbox` with `role="switch"`, and can carry a hint
under its label. A list of radios or checkboxes needs no `CField` around the group: the `<legend>` on top, the hint last,
and each item in a `CField` of its own.

<Demo><Configurations/></Demo>

<<< ../demos/field-configurations.vue

::: tip
Keep the DOM order equal to the visual order. Reversing it with `flex-direction: row-reverse` leaves the tab and
screen-reader order out of step with what the eye sees.
:::

::: warning
The global label of a list is a `<legend>`, not a `CLabel`: see [Naming the group](/components/checkbox#naming-the-group).
:::

### A control the field doesn't own

`CLabel`, `CInput` & co. inject the field context. A plain `<input>` or a third-party date picker cannot, so the slot
hands you the values to bind by hand.

<Demo><Foreign/></Demo>

<<< ../demos/field-foreign-control.vue

::: tip
A third-party component is only accessible if it forwards that id down to its real `<input>`. Check its API
(`uid`, `input-id`, `inputProps`…) rather than assuming a plain `id` lands on the right element.
:::

## API Reference

### Props

None. `id` is an attribute, with a special treatment: see [Precedence](#precedence).

### Slots

The `default` slot holds the label, the control and its supporting texts, and receives these props:

| Slot prop     | Type                  | Description                                                           |
|---------------|-----------------------|-----------------------------------------------------------------------|
| `id`          | `string`              | The shared field id                                                   |
| `describedBy` | `string \| undefined` | Space-separated ids of every registered supporting text, in DOM order |
| `invalid`     | `boolean`             | `true` while a control the browser rejected is still invalid          |
| `message`     | `string`              | The browser's localized validation message, or `''`                   |

`invalid` only turns on when the browser rejects a control (on submit or `checkValidity()`), then follows it live, and
turns off on a form reset, or when the control is disabled, made readonly or removed: see
[Under the hood](/guide/validation#under-the-hood).

### Attributes

All of them land on the wrapper `<div>`, except `id`, which names the label/control pairing instead. See
[Precedence](#precedence).

### Exposed

| Property  | Type                     | Description                                     |
|-----------|--------------------------|-------------------------------------------------|
| `el`      | `HTMLDivElement \| null` | The wrapper element, through a template ref     |
| `invalid` | `boolean`                | The `invalid` slot prop, through a template ref |
| `message` | `string`                 | The `message` slot prop, through a template ref |

`invalid` and `message` are read-only: writing them through the ref warns in development and changes nothing.

### Precedence

Explicit always beats generated:

| You pass                          | Result                                                       |
|-----------------------------------|--------------------------------------------------------------|
| `id` on the control               | Used as-is; the field id is ignored                          |
| `for` on the label                | Used as-is                                                   |
| `aria-describedby` on the control | Used as-is; supporting texts are not appended                |
| `aria-invalid` on the control     | Used as-is; the field's state is ignored                     |
| `id` on `CField` itself           | Names the label/control pairing, **not** the wrapper `<div>` |

That last row surprises people: `<CField id="email-field">` renders `<label for="email-field">` and
`<input id="email-field">`, and the `<div>` gets no id at all — the same id on two elements would be invalid HTML. Use
`class` to target the wrapper.

The [Ids](/guide/ids) guide covers the same cascade across the whole library, plus prefixing, SSR and groups.

## Accessibility

`CField` exists to make three things automatic that are otherwise forgotten: a label pointing at its control, hints
referenced through `aria-describedby`, and `aria-invalid` on a rejected control.

### One control per field

Every control inside a field takes the field id and its `aria-describedby`, and is flagged `aria-invalid` whenever the
field is. Two controls in one field would therefore share an id — invalid HTML, and a label that names only one of
them. Wrap each control in its own `CField`. In development, a field that mounts with several elements
carrying its id logs a warning.

If several controls do end up in one field, the field stays invalid while any of the rejected ones still is, but it
shows one message at a time: the latest one reported.

### Groups

`CRadioGroup` and `CCheckboxGroup` are the exception: a set of items handled as a single control. They are self-wired:
without a `CField` around them, the `<fieldset>` tracks its own supporting texts and validation state; a `CField`
wrapping a whole group owns that state instead. Either way, the `<fieldset>` carries `aria-describedby` and
`aria-invalid`, and the items carry neither and receive no field id, since one id must not land on every input. Wrap
each item in its own `CField` when it needs its own label. See
[`CRadioGroup`](/components/radio#describing-the-group).

::: warning
Name a group with a `<legend>`, never with `CLabel`: see [Naming the group](/components/checkbox#naming-the-group).
:::
