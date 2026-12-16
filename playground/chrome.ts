import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import type { Ref } from 'vue';

// The playground's own chrome: theme, tab in the URL, and the outline of the
// cards on the active tab. None of it touches the components under test.

export type Scheme = 'auto' | 'light' | 'dark';

const schemeKey = 'cui-playground-scheme';

// `color-scheme` drives both the palette (written with light-dark()) and the
// native controls, so the raw components follow the chosen scheme as well.
export function useScheme() {
    const stored = localStorage.getItem(schemeKey);
    const scheme = ref<Scheme>(stored === 'light' || stored === 'dark' ? stored : 'auto');

    watch(scheme, (value) => {
        document.documentElement.style.colorScheme = value === 'auto' ? '' : value;
        localStorage.setItem(schemeKey, value);
    }, { immediate: true });

    return scheme;
}

// The active tab lives in the hash, so a reload or a shared link lands on it.
export function useTabHash<Id extends string>(ids: readonly Id[], active: Ref<Id>) {
    const fromHash = location.hash.slice(1) as Id;

    if (ids.includes(fromHash)) {
        active.value = fromHash;
    }

    watch(active, (id) => {
        history.replaceState(null, '', `#${id}`);
    });
}

export interface OutlineItem {
    id: string
    title: string
}

export interface OutlineGroup {
    title: string
    items: OutlineItem[]
}

function slug(text: string) {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

// Reads the cards of the visible tab from the DOM: they are static markup, so
// listing them by hand would drift as soon as a card is added.
export function useOutline(active: Ref<string>, query: Ref<string>) {
    const outline = ref<OutlineGroup[]>([]);
    const current = ref('');
    const shown = ref(0);
    // Ids of the cards the filter keeps, so the outline hides the others too.
    const matching = ref(new Set<string>());
    let cards: HTMLElement[] = [];
    let observer: IntersectionObserver | null = null;

    function collect() {
        const main = document.querySelector<HTMLElement>(`main[data-tab="${active.value}"]`);

        cards = main ? Array.from(main.querySelectorAll<HTMLElement>('section.card')) : [];

        const groups: OutlineGroup[] = [];

        for (const card of cards) {
            const title = card.querySelector('h2')?.textContent?.trim() ?? '';
            const group = card.closest('.group')?.querySelector('.group-title')?.textContent?.trim() ?? '';

            card.id ||= `card-${slug(title)}`;

            if (groups.at(-1)?.title !== group) {
                groups.push({ title: group,
                    items: [] });
            }

            groups.at(-1)!.items.push({ id: card.id,
                title });
        }

        outline.value = groups;
        observe();
        filter();
    }

    // The card nearest the top of the viewport is the current one.
    function observe() {
        observer?.disconnect();
        observer = new IntersectionObserver((entries) => {
            const top = entries.filter((entry) => entry.isIntersecting)
                .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];

            if (top) {
                current.value = top.target.id;
            }
        }, { rootMargin: '-88px 0px -65% 0px' });

        for (const card of cards) {
            observer.observe(card);
        }
    }

    function filter() {
        const needle = query.value.trim().toLowerCase();

        const kept = new Set<string>();

        for (const card of cards) {
            const haystack = [
                card.querySelector('h2')?.textContent,
                card.querySelector('.doc')?.textContent
            ].join(' ').toLowerCase();
            const match = !needle || haystack.includes(needle);

            card.hidden = !match;

            if (match) {
                kept.add(card.id);
            }
        }

        matching.value = kept;
        shown.value = kept.size;

        for (const group of document.querySelectorAll<HTMLElement>(`main[data-tab="${active.value}"] .group`)) {
            group.hidden = !group.querySelector('section.card:not([hidden])');
        }
    }

    function jump(id: string) {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth',
            block: 'start' });

        current.value = id;
    }

    watch(active, () => nextTick(collect));
    watch(query, filter);
    onMounted(collect);
    onBeforeUnmount(() => observer?.disconnect());

    return { outline,
        current,
        shown,
        matching,
        jump };
}

// "/" focuses the filter, as on most documentation sites; Escape empties it.
export function useFilterShortcut(input: Readonly<Ref<HTMLInputElement | null>>, query: Ref<string>) {
    function onKey(event: KeyboardEvent) {
        const target = event.target as HTMLElement;
        const typing = target.closest('input, textarea, select, [contenteditable="true"]');

        if (event.key === '/' && !typing) {
            event.preventDefault();
            input.value?.focus();
        } else if (event.key === 'Escape' && target === input.value) {
            query.value = '';
        }
    }

    onMounted(() => document.addEventListener('keydown', onKey));
    onBeforeUnmount(() => document.removeEventListener('keydown', onKey));
}
