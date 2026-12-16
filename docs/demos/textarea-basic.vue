<script setup lang="ts">
import { ref } from 'vue';
import { CField, CLabel, CTextarea } from '@charpente-ui/vue';

const message = ref('');
</script>

<template>
    <CField>
        <CLabel>Message</CLabel>
        <CTextarea v-model.lazy="message" rows="3" placeholder="Updates on change, not on keystroke"/>
    </CField>

    <p class="value">{{ JSON.stringify(message) }}</p>
</template>
