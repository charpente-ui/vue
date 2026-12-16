<script setup lang="ts">
import { ref } from 'vue';
import { CField, CInput, CLabel } from '@charpente-ui/vue';

const name = ref('');
const age = ref(0);
</script>

<template>
    <CField>
        <CLabel>Name (trimmed)</CLabel>
        <CInput v-model.trim="name"/>
    </CField>

    <CField>
        <CLabel>Age (number)</CLabel>
        <CInput v-model.number="age" type="number"/>
    </CField>

    <p class="value">name: {{ JSON.stringify(name) }} · age: {{ age }} ({{ typeof age }})</p>
</template>
