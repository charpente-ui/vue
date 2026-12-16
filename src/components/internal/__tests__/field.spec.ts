import { describe, expect, it } from 'vitest';
import { defineComponent, h, ref } from 'vue';
import { mount } from '@vue/test-utils';
import { useFieldState } from '../field';

function mountFieldState() {
    let state!: ReturnType<typeof useFieldState>;

    mount(defineComponent({
        setup() {
            const root = ref<HTMLElement | null>(null);

            state = useFieldState(root);

            return () => h('div', { ref: root });
        }
    }));

    return state;
}

describe('useFieldState', () => {
    it('ignores unregistering an id it never registered', () => {
        const state = mountFieldState();

        state.registerSupportingText('hint');
        state.unregisterSupportingText('unknown');

        expect(state.describedBy.value).toBe('hint');
    });
});
