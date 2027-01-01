---
description: CCheckbox — a headless Vue 3 checkbox that toggles a boolean or adds and removes a value from an array, indeterminate state included.
---

# Checkbox

One component for the two things checkboxes actually do: toggle a boolean, or add and remove a value from an array.

```ts
import { CCheckbox, CCheckboxGroup } from '@charpente-ui/vue';
```

`CCheckboxGroup` renders the `<fieldset>` that holds a set of them together: one array model, one optional `name`, one
description. Both components are documented on this page.

## Examples

<script setup>
import Basic from '../demos/checkbox-basic.vue';
import Indeterminate from '../demos/checkbox-indeterminate.vue';
import Group from '../demos/checkbox-group.vue';
import Described from '../demos/checkbox-group-described.vue';
import Terms from '../demos/checkbox-terms.vue';
import Switch from '../demos/checkbox-switch.vue';
import GroupHint from '../demos/checkbox-group-hint.vue';
import GroupMin from '../demos/checkbox-group-min.vue';
import GroupMax from '../demos/checkbox-group-max.vue';
import ItemHint from '../demos/checkbox-item-hint.vue';
import Disabled from '../demos/checkbox-disabled.vue';
import SelectAll from '../demos/checkbox-select-all.vue';
</script>

### Boolean and array models

Bind an array plus a `value` for array behavior; bind a boolean and omit `value` for a plain toggle.

<Demo><Basic/></Demo>

<<< ../demos/checkbox-basic.vue

### Indeterminate

`indeterminate` is a DOM property, not an HTML attribute — you cannot set it from markup in plain HTML. That is why it
is a real prop here instead of a passthrough. A click clears the mixed state in the browser: derive it from your data,
as below, or bind `v-model:indeterminate` to have it set back to `false`.

<Demo><Indeterminate/></Demo>

<<< ../demos/checkbox-indeterminate.vue

### Grouped

Inside a `CCheckboxGroup`, drop the `v-model`: the group collects every checked `value` into one array.

<Demo><Group/></Demo>

<<< ../demos/checkbox-group.vue

### Single required checkbox

A boolean checkbox with `required` blocks the submit until it is checked; the message lands in the
`CSupportingText validation`.

<Demo><Terms/></Demo>

<<< ../demos/checkbox-terms.vue

### Switch

`role="switch"` turns the checkbox into a switch for assistive technology, with a hint under it.

<Demo><Switch/></Demo>

<<< ../demos/checkbox-switch.vue

### Group with a hint

A `CSupportingText` inside the group is announced once, when the fieldset is entered.

<Demo><GroupHint/></Demo>

<<< ../demos/checkbox-group-hint.vue

### At least one

A group has no validity of its own: put a `rule` on one checkbox. See
[Rules on a group](/guide/validation#rules-on-a-group).

<Demo><GroupMin/></Demo>

<<< ../demos/checkbox-group-min.vue

### At most N

The same pattern, reversed: the rule rejects a selection that grows past the limit.

<Demo><GroupMax/></Demo>

<<< ../demos/checkbox-group-max.vue

### An item with its own hint

Wrap an item in its own `CField` to give it a label and a hint of its own.

<Demo><ItemHint/></Demo>

<<< ../demos/checkbox-item-hint.vue

### Disabled group and item

`disabled` on the group disables every checkbox; on a checkbox it disables that one only.

<Demo><Disabled/></Demo>

<<< ../demos/checkbox-disabled.vue

### Select all

A parent checkbox with `indeterminate` drives the group: partially selected shows the mixed state.

<Demo><SelectAll/></Demo>

<<< ../demos/checkbox-select-all.vue

### Setting the name

Set `name` on the group and every checkbox inherits it. A checkbox can still override it with its own `name`.

```vue
<CCheckboxGroup v-model="selected" name="fruits">...</CCheckboxGroup>
```

Leave it out and no `name` is emitted at all — see [Why no name is generated](#why-no-name-is-generated).

## API Reference

### CCheckbox

#### Props

| Prop    | Type                                                | Default | Description                                                                                                                                                                                |
|---------|-----------------------------------------------------|---------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `value` | `unknown`                                           | —       | Value added to / removed from the model array when checked                                                                                                                                 |
| `rule`  | `ValidationRule<boolean \| unknown[] \| undefined>` | —       | See [Rules of your own](/guide/validation#rules-of-your-own). The type covers a toggle, a value array and a group — [narrow it](/guide/validation#the-value-type-is-wider-than-your-field) |

#### Model

| Binding                 | Type                   | Default | Description                                                                              |
|-------------------------|------------------------|---------|------------------------------------------------------------------------------------------|
| `v-model`               | `boolean \| unknown[]` | —       | A boolean toggles; an array gets `value` added and removed                               |
| `v-model:indeterminate` | `boolean`              | `false` | Sets the DOM `indeterminate` property; set back to `false` when the user toggles the box |

Inside a group, the group's model takes over: a `v-model` on the checkbox itself is ignored, with a warning in
development.

`CCheckbox` binds a boolean or an array: `true-value` and `false-value` are not supported, and make Vue log an invalid
prop type warning on `modelValue`. To store other values, such as `'yes'` and `'no'`, map the boolean in your app with a
writable `computed`.

::: tip
Standalone, `CCheckbox` accepts any `value`: strings, numbers, booleans, objects. Vue matches it against the model with
a loose, structural equality, exactly as `v-model` does on a native checkbox. Inside a group the model is typed
`(string | number)[] | null`; stick to those types there.
:::

#### Attributes

All of them land on the `<input type="checkbox">`: `disabled`, `required`, `name`, `class`… An explicit `id`,
`aria-describedby` or `aria-invalid` wins over the generated one, and an explicit `name` wins over the group's. A group
with no `name` of its own emits none, so the box keeps whatever you set here, or nothing.

#### Exposed

| Property | Type                       | Description                           |
|----------|----------------------------|---------------------------------------|
| `el`     | `HTMLInputElement \| null` | The `<input>`, through a template ref |

```vue
<CCheckbox ref="control"/>
```

```js
const control = useTemplateRef('control');

control.value?.el?.focus();
```

### CCheckboxGroup

#### Props

| Prop     | Type     | Default | Description                                             |
|----------|----------|---------|---------------------------------------------------------|
| `legend` | `string` | —       | Text of the `<legend>` rendered first, naming the group |

#### Model

| Binding   | Type                           | Default | Description                                                                        |
|-----------|--------------------------------|---------|------------------------------------------------------------------------------------|
| `v-model` | `(string \| number)[] \| null` | `[]`    | Values of every checked descendant; `null` is read as an empty list, never emitted |

#### Slots

| Slot      | Description                                    |
|-----------|------------------------------------------------|
| `default` | The checkboxes, after the `legend` prop if set |

#### Attributes

While the group shows an error, the `<fieldset>` also carries `data-invalid` for styling. All of them land on the
`<fieldset>`: `id`, `class`, `aria-*`, `disabled`… except `name`, which goes to every item
instead, and `disabled` disables every item natively. An explicit `aria-describedby` or `aria-invalid` wins over the generated one:
see [Describing the group](#describing-the-group).

#### Exposed

| Property  | Type                          | Description                                                   |
|-----------|-------------------------------|---------------------------------------------------------------|
| `el`      | `HTMLFieldSetElement \| null` | The `<fieldset>`, through a template ref                      |
| `invalid` | `boolean`                     | `true` while a checkbox the browser rejected is still invalid |
| `message` | `string`                      | The browser's localized validation message, or `''`           |

Both are read-only. Inside a `CField`, `invalid` and `message` reflect the field's state.

## Accessibility

### Keyboard

| Key              | Behavior                     |
|------------------|------------------------------|
| <kbd>Space</kbd> | Toggles the focused checkbox |
| <kbd>Tab</kbd>   | Moves focus in and out       |

Each checkbox is its own tab stop — unlike radios, which share one.

### Why no name is generated

The `name` attribute is the key your data is submitted under, and the library cannot know your server's schema.
Inventing one would post the boxes under a meaningless key, so `CCheckboxGroup` stays silent until you provide one. With
no `name`, the boxes are simply not submitted — which is what omitting it asks for. `v-model` is unaffected either way.

::: tip
[`CRadioGroup`](/components/radio#why-the-name-is-generated) does the opposite and falls back to a generated name. On
radios the shared `name` drives arrow-key navigation and group-level `required`, so a missing one breaks the keyboard.
Nothing native depends on it for checkboxes.
:::

### Naming the group

<!--@include: ../_group-naming.md-->

### Describing the group

<!--@include: ../_group-describing.md-->

<Demo><Described/></Demo>

<<< ../demos/checkbox-group-described.vue
