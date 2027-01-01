<script setup lang="ts">
import { computed, inject, onMounted, provide, readonly, useAttrs, useTemplateRef } from 'vue';
import { isDev } from './internal/env';
import { useGeneratedId } from './internal/id';
import { fieldKey } from './internal/keys';
import type { FieldContext } from './internal/keys';
import { resolveDataInvalid, useFieldState } from './internal/field';

defineOptions({
    name: 'CField',
    inheritAttrs: false
});

const attrs = useAttrs();
// A field nested in another field or in a group, such as one CField per group item.
const parentField = inject(fieldKey, null);
const generatedId = useGeneratedId();
const rootRef = useTemplateRef('root');
const {
    describedBy,
    invalid: invalidated,
    validationMessage,
    registerSupportingText,
    unregisterSupportingText,
    syncValidity,
    forgetControl,
    onInvalid,
    onInput
} = useFieldState(rootRef);

const fieldId = computed(() => {
    return typeof attrs.id === 'string' ? attrs.id : generatedId;
});

// `id` drives the label/input pairing instead of the wrapper div: reusing it
// on both would put the same id on two different DOM elements.
// A function, not a computed: spreading empty `attrs` reads no key, so a computed would
// never see an attribute added later.
function rootAttrs() {
    const rest = { ...attrs };

    delete rest.id;

    return rest;
}

// One CField per group item: the group already flags the fieldset, so the item's
// control is not flagged a second time. The field keeps its own state for its slot,
// its exposed refs and a validation text written inside it.
const controlInvalid = parentField?.groupItem ? computed(() => false) : invalidated;

const dataInvalid = computed(() => {
    return resolveDataInvalid(attrs['data-invalid'], controlInvalid.value);
});

// A rule re-checks after the events have crossed the tree, so its report goes to
// every enclosing field: a group judged by a rule on its items must hear it too.
function syncEveryField(control: Parameters<FieldContext['syncValidity']>[0]) {
    syncValidity(control);
    parentField?.syncValidity(control);
}

function forgetEveryControl(control: Parameters<FieldContext['forgetControl']>[0]) {
    forgetControl(control);
    parentField?.forgetControl(control);
}

provide(fieldKey, {
    id: fieldId,
    describedBy,
    invalid: controlInvalid,
    validationMessage,
    registerSupportingText,
    unregisterSupportingText,
    syncValidity: syncEveryField,
    forgetControl: forgetEveryControl
});

// Controls do not register with their field, so the DOM is asked once they are
// mounted. Ids are compared as strings: an app's own id may not be a valid selector.
if (isDev()) {
    onMounted(() => {
        const sharing = [
            ...rootRef.value!.querySelectorAll('[id]')
        ].filter((element) => element.id === fieldId.value);

        if (sharing.length > 1) {
            console.warn('[Charpente] CField holds several controls with the same id. Use one CField per control, '
                + 'or give the others an explicit `id`.');
        }
    });
}

defineExpose({
    el: rootRef,
    invalid: readonly(invalidated),
    message: readonly(validationMessage)
});
</script>

<template>
    <div v-bind="rootAttrs()" ref="root" :data-invalid="dataInvalid" @invalid.capture="onInvalid" @input="onInput" @change="onInput">
        <slot :id="fieldId" :described-by="describedBy" :invalid="invalidated" :message="validationMessage"/>
    </div>
</template>
