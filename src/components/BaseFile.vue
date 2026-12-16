<script setup lang="ts">
import { useTemplateRef, watch } from 'vue';
import { useFieldControl } from './internal/field';
import { useCustomValidity } from './internal/validity';
import type { ValidationRule } from '../types';

defineOptions({
    name: 'CFile',
    inheritAttrs: false
});

const props = defineProps<{
    rule?: ValidationRule<FileList | null | undefined, HTMLInputElement>
}>();

const model = defineModel<FileList | null>();
const inputRef = useTemplateRef('input');
const { controlId, describedBy, ariaInvalid } = useFieldControl();

useCustomValidity(inputRef, model, () => props.rule);

function handleChange(event: Event) {
    model.value = (event.target as HTMLInputElement).files;
}

// The element only fills `files` from the picker, so a list set by the app —
// a drop zone, a restored draft — is written back, or the native `required`
// and a native submission would both see an empty input. The element is watched
// too: a list the model already holds at mount is written as soon as it exists.
watch([
    model,
    inputRef
], ([
    value,
    input
]) => {
    // Defensive null guard required by the `HTMLInputElement | null` ref type: the
    // watcher first fires once the element exists and stops at unmount, before the
    // ref goes back to null — excluded from coverage rather than fake-tested.
    /* v8 ignore next 3 */
    if (!input) {
        return;
    }

    if (!value) {
        input.value = '';
    } else if (input.files !== value) {
        input.files = value;
    }
});

// The native element, so an app can call what only the DOM offers:
// focus(), select(), showPicker(), reportValidity(). Vue's own `$el` would
// technically reach it, but it is untyped and an implementation detail.
defineExpose({
    el: inputRef
});
</script>

<template>
    <input v-bind="$attrs" :id="controlId" ref="input" :aria-describedby="describedBy" :aria-invalid="ariaInvalid"
           type="file" @change="handleChange"/>
</template>
