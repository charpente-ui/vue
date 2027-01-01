<script setup lang="ts">
import { computed, defineComponent, h, ref, useTemplateRef } from 'vue';
import { CButton,
    CCheckbox,
    CCheckboxGroup,
    CField,
    CFile,
    CForm,
    CInput,
    CLabel,
    CRadio,
    CRadioGroup,
    CSelect,
    CSupportingText,
    CTextarea } from '@charpente-ui/vue';
import type { SelectOptionItem } from '@charpente-ui/vue';
import { useFilterShortcut, useOutline, useScheme, useTabHash } from './chrome';

const svgButton = ref<{ el: HTMLElement | SVGElement | null } | null>(null);
const svgButtonTag = computed(() => svgButton.value?.el?.tagName ?? '');
const text = ref('');
const number = ref(0);
const lazyText = ref('');
const trimmedText = ref('');
const fieldText = ref('');
const showFieldNote = ref(false);
const nativeDate = ref('');
const textarea = ref('');
const checkbox = ref(false);
const checkboxGroup = ref<string[]>([]);
const radioStandalone = ref('');
const radio = ref('');
const selfPlan = ref('');
const selfTags = ref<string[]>([]);
const select = ref('');
const selectMultiple = ref<string[]>([]);
const selectMultipleUnset = ref<string[]>();
const selectOptions = ref('');
const selectGrouped = ref<string | number>('');

const flatOptions: SelectOptionItem[] = [
    'apple',
    { label: 'Banana',
        value: 'banana' },
    { label: 'Cherry (out of stock)',
        value: 'cherry',
        disabled: true }
];

const groupedOptions: SelectOptionItem[] = [
    { label: 'Citrus',
        options: [
            'lemon',
            'orange'
        ] },
    { label: 'Berries',
        options: [
            { label: 'Strawberry',
                value: 1 },
            { label: 'Raspberry',
                value: 2 }
        ] },
    { label: 'Unavailable',
        disabled: true,
        options: [
            'durian'
        ] }
];
const file = ref<FileList | null>(null);

// What a drop zone would hand over: a FileList that never went through the picker.
function useGeneratedFile() {
    const transfer = new DataTransfer();

    transfer.items.add(new File([
        'hello'
    ], 'generated.txt', { type: 'text/plain' }));

    file.value = transfer.files;
}

const allFruits = [
    'apple',
    'banana',
    'cherry'
];
const fruits = ref<string[]>([]);

const allSelected = computed({
    get: () => fruits.value.length === allFruits.length,
    set: (checked) => {
        fruits.value = checked ? [
            ...allFruits
        ] : [];
    }
});

const someSelected = computed(() => {
    return fruits.value.length > 0 && fruits.value.length < allFruits.length;
});

const nameFieldRef = ref<InstanceType<typeof CField> | null>(null);
const form = ref({ name: '',
    email: '',
    message: '',
    password: '',
    confirm: '',
    terms: false });
const submitted = ref<string | null>(null);

// Empty matches empty, so the pair starts valid and only blocks once the two
// actually diverge.
function matchPassword(value: string | number | undefined) {
    return value === form.value.password ? '' : 'Both passwords must match.';
}

// Inside a group the value is the group's array: it is what narrows the
// checkbox's wider type.
function atLeastOne(value: boolean | unknown[] | undefined) {
    return Array.isArray(value) && value.length >= 1 ? '' : 'Pick at least one.';
}

// On a field that is also `required`, to show the rule waiting its turn: while
// the native constraint fails, the browser's own localized message is what
// shows.
function noDigits(value: string | number | undefined) {
    return (/\d/).test(String(value ?? '')) ? 'A name cannot contain digits.' : '';
}

function onSubmit(event: SubmitEvent) {
    const submitter = event.submitter as HTMLButtonElement | null;

    submitted.value = JSON.stringify({ draft: !!submitter?.formNoValidate,
        ...form.value }, null, 2);
}

function resetForm() {
    form.value = { name: '',
        email: '',
        message: '',
        password: '',
        confirm: '',
        terms: false };

    submitted.value = null;
}

// ---------------------------------------------------------------------------
// Scenarios tab: one example per documented behaviour the first two tabs don't
// render, so the e2e suite can drive each of them in a real browser. Mounted
// with `v-if`, so none of it exists until the tab is opened.
// ---------------------------------------------------------------------------

// A stand-in for a router link: a component, not a tag, that renders an <a>.
const FakeLink = defineComponent({
    name: 'FakeLink',
    setup(_, { slots }) {
        return () => h('a', { href: '#component-link' }, slots.default?.());
    }
});

const componentButton = ref<{ el: HTMLElement | SVGElement | null } | null>(null);
const componentButtonTag = computed(() => componentButton.value?.el?.tagName.toLowerCase() ?? '');
const buttonClicks = ref(0);
const buttonSubmits = ref(0);

const exposedLabel = ref<{ el: HTMLLabelElement | null } | null>(null);
const exposedLabelTag = computed(() => exposedLabel.value?.el?.tagName.toLowerCase() ?? '');

const focusTarget = ref<{ el: HTMLInputElement | null } | null>(null);
// Form state that starts empty as null, as a store or an API often hands it.
const nullableCity = ref<string | null>(null);
const nullableSize = ref<string | null>(null);
const nullableTags = ref<string[] | null>(null);
const newsletter = ref<boolean | null>(null);
// Owned state, not derived: v-model:indeterminate is told when a click clears it.
const mixed = ref(true);
const mixedChecked = ref(false);

const noteTrim = ref('');
const noteLazy = ref('');
const noteNumber = ref<string | number>('');
const noteRequired = ref('');
const noteSent = ref(false);

function noSpam(value: string | number | undefined) {
    return String(value ?? '').includes('spam') ? 'No spam, please.' : '';
}

const exposedText = ref<{ el: HTMLElement | SVGElement | null } | null>(null);
const exposedTextTag = computed(() => exposedText.value?.el?.tagName.toLowerCase() ?? '');
const showExtraHint = ref(true);
const showOnlyHint = ref(true);

const switchOn = ref(false);
const standaloneList = ref<string[]>([]);

const perks = ref<string[]>([]);
const perksSaved = ref(false);
const perksGroup = ref<{ invalid: boolean,
    message: string } | null>(null);

function atMostTwo(value: boolean | unknown[] | undefined) {
    return Array.isArray(value) && value.length > 2 ? 'Pick two perks at most.' : '';
}

const wholeDisabled = ref<string[]>([
    'a'
]);
const partlyDisabled = ref<string[]>([
    'a'
]);
const wrappedGroup = ref<string[]>([]);
const itemHinted = ref<string[]>([]);

const size = ref('m');
const seat = ref('');
const seatBooked = ref(false);
const disabledSize = ref('s');
const partlyDisabledSize = ref('s');

// The group's model is shared, so a rule on one item sees the whole selection.
function noMiddle(value: unknown) {
    return value === 'middle' ? 'The middle seats are taken.' : '';
}

const objectPlans = [
    { id: 1,
        label: 'Basic' },
    { id: 2,
        label: 'Team' }
];
const pickedPlan = ref<typeof objectPlans[number] | null>(null);

const country = ref('');
const countrySaved = ref(false);

function noMars(value: string | number | (string | number)[] | undefined) {
    return value === 'mars' ? 'Mars is not served yet.' : '';
}

const reorderOptions = ref<SelectOptionItem[]>([
    'apple',
    'banana',
    'cherry'
]);
const reorderPick = ref('banana');

function reverseOptions() {
    reorderOptions.value = [
        ...reorderOptions.value
    ].reverse();
}

function dropFirstOption() {
    reorderOptions.value = reorderOptions.value.filter((option) => option !== 'apple');
}

const files = ref<FileList | null>(null);
const avatar = ref<FileList | null>(null);
const avatarSaved = ref(false);

function maxTenBytes(value: FileList | null | undefined) {
    return value && Array.from(value).some((item) => item.size > 10) ? 'Ten bytes at most.' : '';
}

const formSubmits = ref(0);
const formRefusals = ref(0);
const nativeSubmits = ref(0);
const novalidateSubmits = ref(0);
const exposedForm = ref<{ el: HTMLFormElement | null } | null>(null);

const messageField = ref<{ invalid: boolean,
    message: string } | null>(null);

const lockedState = ref<'disabled' | 'readonly' | null>(null);
const showRemovable = ref(true);

function alwaysRejected() {
    return 'Rejected by the rule.';
}

const showMisuse = ref(false);
const misuseRadio = ref('');
const misuseChecks = ref<string[]>([]);
const misuseCheck = ref(false);

const tabs = [
    { id: 'primitives',
        label: 'Primitives' },
    { id: 'composition',
        label: 'Composition' },
    { id: 'scenarios',
        label: 'Scenarios' }
] as const;
const activeTab = ref<typeof tabs[number]['id']>('primitives');

const schemes = [
    { id: 'auto',
        label: 'System colour scheme',
        icon: 'M12 3a9 9 0 1 0 0 18V3Z' },
    { id: 'light',
        label: 'Light colour scheme',
        icon: 'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0-5v3m0 14v3M2 12h3m14 0h3M4.9 4.9 7 7m10 10 2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1' },
    { id: 'dark',
        label: 'Dark colour scheme',
        icon: 'M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z' }
] as const;
const scheme = useScheme();
const query = ref('');
const filterInput = useTemplateRef('filter');

useTabHash(tabs.map((tab) => tab.id), activeTab);
useFilterShortcut(filterInput, query);

const { outline, current, shown, matching, jump } = useOutline(activeTab, query);
</script>

<template>
    <div class="app">
        <header class="topbar">
            <div class="brand">
                <svg class="brand-mark" viewBox="0 0 44 44" aria-hidden="true">
                    <defs>
                        <linearGradient id="pg-mark" x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse">
                            <stop offset="0" stop-color="var(--accent)"/>
                            <stop offset="1" stop-color="var(--coral)"/>
                        </linearGradient>
                    </defs>
                    <g fill="url(#pg-mark)">
                        <rect width="12" height="12" rx="3"/>
                        <rect x="32" width="12" height="12" rx="3"/>
                        <rect x="16" y="16" width="12" height="12" rx="3"/>
                        <rect y="32" width="12" height="12" rx="3"/>
                        <rect x="32" y="32" width="12" height="12" rx="3"/>
                    </g>
                    <g fill="none" stroke="url(#pg-mark)" stroke-width="2">
                        <rect x="17" y="1" width="10" height="10" rx="2.25"/>
                        <rect x="1" y="17" width="10" height="10" rx="2.25"/>
                        <rect x="33" y="17" width="10" height="10" rx="2.25"/>
                        <rect x="17" y="33" width="10" height="10" rx="2.25"/>
                    </g>
                </svg>
                <span class="brand-name">Charpente UI</span>
                <span class="badge">Playground</span>
            </div>

            <nav class="tabs" aria-label="Playground sections">
                <button v-for="tab in tabs"
                        :key="tab.id"
                        type="button"
                        class="tab"
                        :class="{ 'tab--active': activeTab === tab.id }"
                        :aria-pressed="activeTab === tab.id"
                        @click="activeTab = tab.id">
                    {{ tab.label }}
                </button>
            </nav>

            <div class="schemes" role="group" aria-label="Colour scheme">
                <button v-for="option in schemes"
                        :key="option.id"
                        type="button"
                        class="scheme"
                        :aria-label="option.label"
                        :title="option.label"
                        :aria-pressed="scheme === option.id"
                        @click="scheme = option.id">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="option.icon"/></svg>
                </button>
            </div>
        </header>

        <div class="layout">
            <aside class="sidebar">
                <label class="filter">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m21 21-4.3-4.3M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14Z"/></svg>
                    <input ref="filter" v-model="query" type="search" placeholder="Filter the cards"
                           aria-label="Filter the cards" aria-keyshortcuts="/"/>
                    <kbd aria-hidden="true">/</kbd>
                </label>
                <p class="filter-count" aria-live="polite">
                    {{ shown }} {{ shown === 1 ? 'card' : 'cards' }}{{ query ? ' match' : '' }}
                </p>
                <nav class="outline" aria-label="Cards on this tab">
                    <template v-for="group in outline" :key="group.title">
                        <p v-if="group.title && group.items.some((item) => matching.has(item.id))" class="outline-group">
                            {{ group.title }}
                        </p>
                        <ul>
                            <li v-for="item in group.items" v-show="matching.has(item.id)" :key="item.id">
                                <a :href="`#${item.id}`" :aria-current="current === item.id ? 'location' : undefined"
                                   @click.prevent="jump(item.id)">{{ item.title }}</a>
                            </li>
                        </ul>
                    </template>
                </nav>
            </aside>

            <div class="content">
                <div class="intro">
                    <h1>Every component, <span class="gradient">unstyled</span>.</h1>
                    <p class="subtitle">Headless Vue 3 form components — zero CSS, full control.</p>
                    <p class="notice">
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 8h.01M11 12h1v4h1M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18Z"/></svg>
                        <span>
                            These components ship with <strong>no styles</strong>. What you see in each example is the
                            browser's own rendering, only tinted with <code>accent-color</code> — no class is applied to
                            any component. Bring your own CSS, Tailwind, or any design system.
                        </span>
                    </p>
                </div>

                <main v-show="activeTab === 'primitives'" data-tab="primitives" class="sections">
                    <div class="group">
                        <h3 class="group-title">Actions</h3>
                        <div class="group-cards">
                            <section class="card">
                                <h2>CButton</h2>
                                <p class="doc">
                                    Stays a native <code>&lt;button&gt;</code> by default, but swaps to any tag — a link, a
                                    router component — while keeping the same attribute passthrough. On a real button it
                                    defaults to <code>type="button"</code> instead of the browser's own
                                    <code>type="submit"</code>, so it never triggers an accidental form submit unless you ask
                                    for it.
                                </p>
                                <div class="example">
                                    <div class="row">
                                        <CButton>Button</CButton>
                                        <CButton as="a" href="#">As link</CButton>
                                        <CButton ref="svgButton" as="svg"/>
                                        <span data-testid="svg-button-tag">{{ svgButtonTag }}</span>
                                    </div>
                                    <p class="value">Defaults to <code>type="button"</code> — no accidental form submits.</p>
                                    <div class="code-block">
                                        <div class="code-block__header">
                                            <span class="code-block__label">Example</span>
                                            <span class="code-block__lang">vue</span>
                                        </div>
                                        <pre class="snippet"><code v-pre><span class="punc">&lt;</span><span class="tag">CButton</span><span class="punc">&gt;</span>Button<span class="punc">&lt;/</span><span class="tag">CButton</span><span class="punc">&gt;</span>
<span class="punc">&lt;</span><span class="tag">CButton</span> <span class="attr">as</span><span class="punc">=</span><span class="str">&quot;a&quot;</span> <span class="attr">href</span><span class="punc">=</span><span class="str">&quot;/link&quot;</span><span class="punc">&gt;</span>As link<span class="punc">&lt;/</span><span class="tag">CButton</span><span class="punc">&gt;</span></code></pre>
                                    </div>
                                </div>
                            </section>
                        </div>
                    </div>

                    <div class="group">
                        <h3 class="group-title">Text entry</h3>
                        <div class="group-cards">
                            <section class="card">
                                <h2>CInput</h2>
                                <p class="doc">
                                    A thin wrapper around a native <code>&lt;input&gt;</code>, auto-linked to
                                    <code>CField</code> via <code>useId()</code> so you never wire <code>for</code>/<code>id</code>
                                    by hand. It also understands Vue's native <code>v-model</code> modifiers —
                                    <code>.trim</code>, <code>.number</code>, <code>.lazy</code> — the same ones you'd use on
                                    a plain input.
                                </p>
                                <div class="example">
                                    <CField class="field">
                                        <CLabel>Text</CLabel>
                                        <CInput v-model="text" placeholder="Type something..."/>
                                    </CField>
                                    <CField class="field">
                                        <CLabel>Number</CLabel>
                                        <CInput v-model.number="number" type="number"/>
                                    </CField>
                                    <CField class="field">
                                        <CLabel>Trimmed</CLabel>
                                        <CInput v-model.trim="trimmedText" placeholder="  Spaces are stripped  "/>
                                    </CField>
                                    <CField class="field">
                                        <CLabel>Lazy (updates on blur/enter)</CLabel>
                                        <CInput v-model.lazy="lazyText" placeholder="Type, then blur..."/>
                                    </CField>
                                    <p class="value">Text: <code>{{ text }}</code></p>
                                    <p class="value">Number: <code>{{ number }}</code> ({{ typeof number }})</p>
                                    <p class="value">Trimmed: <code>[{{ trimmedText }}]</code></p>
                                    <p class="value">Lazy: <code>{{ lazyText }}</code></p>
                                    <div class="code-block">
                                        <div class="code-block__header">
                                            <span class="code-block__label">Example</span>
                                            <span class="code-block__lang">vue</span>
                                        </div>
                                        <pre class="snippet"><code v-pre><span class="punc">&lt;</span><span class="tag">CField</span><span class="punc">&gt;</span>
  <span class="punc">&lt;</span><span class="tag">CLabel</span><span class="punc">&gt;</span>Text<span class="punc">&lt;/</span><span class="tag">CLabel</span><span class="punc">&gt;</span>
  <span class="punc">&lt;</span><span class="tag">CInput</span> <span class="attr">v-model</span><span class="punc">=</span><span class="str">&quot;text&quot;</span> <span class="attr">placeholder</span><span class="punc">=</span><span class="str">&quot;Type something...&quot;</span><span class="punc">/&gt;</span>
<span class="punc">&lt;/</span><span class="tag">CField</span><span class="punc">&gt;</span></code></pre>
                                    </div>
                                </div>
                            </section>

                            <section class="card">
                                <h2>CTextarea</h2>
                                <p class="doc">
                                    Same auto-ID linking as <code>CInput</code>, applied to a native
                                    <code>&lt;textarea&gt;</code> — including the <code>.trim</code>/<code>.number</code>/
                                    <code>.lazy</code> model modifiers.
                                </p>
                                <div class="example">
                                    <CField class="field">
                                        <CLabel>Message</CLabel>
                                        <CTextarea v-model="textarea" placeholder="Type something..."/>
                                    </CField>
                                    <p class="value">Value: <code>{{ textarea }}</code></p>
                                    <div class="code-block">
                                        <div class="code-block__header">
                                            <span class="code-block__label">Example</span>
                                            <span class="code-block__lang">vue</span>
                                        </div>
                                        <pre class="snippet"><code v-pre><span class="punc">&lt;</span><span class="tag">CField</span><span class="punc">&gt;</span>
  <span class="punc">&lt;</span><span class="tag">CLabel</span><span class="punc">&gt;</span>Message<span class="punc">&lt;/</span><span class="tag">CLabel</span><span class="punc">&gt;</span>
  <span class="punc">&lt;</span><span class="tag">CTextarea</span> <span class="attr">v-model</span><span class="punc">=</span><span class="str">&quot;message&quot;</span><span class="punc">/&gt;</span>
<span class="punc">&lt;/</span><span class="tag">CField</span><span class="punc">&gt;</span></code></pre>
                                    </div>
                                </div>
                            </section>
                        </div>
                    </div>

                    <div class="group">
                        <h3 class="group-title">Checkbox</h3>
                        <div class="group-cards">
                            <section class="card">
                                <h2>CCheckbox</h2>
                                <p class="doc">
                                    A standalone checkbox binds <code>v-model</code> straight to a boolean. Attributes like
                                    <code>disabled</code> or <code>required</code> pass through untouched to the native
                                    input.
                                </p>
                                <div class="example">
                                    <CField class="check-row">
                                        <CCheckbox v-model="checkbox"/>
                                        <CLabel>Single checkbox</CLabel>
                                    </CField>
                                    <p class="value">Value: <code>{{ checkbox }}</code></p>
                                    <div class="code-block">
                                        <div class="code-block__header">
                                            <span class="code-block__label">Example</span>
                                            <span class="code-block__lang">vue</span>
                                        </div>
                                        <pre class="snippet"><code v-pre><span class="punc">&lt;</span><span class="tag">CField</span><span class="punc">&gt;</span>
  <span class="punc">&lt;</span><span class="tag">CCheckbox</span> <span class="attr">v-model</span><span class="punc">=</span><span class="str">&quot;checked&quot;</span><span class="punc">/&gt;</span>
  <span class="punc">&lt;</span><span class="tag">CLabel</span><span class="punc">&gt;</span>Single checkbox<span class="punc">&lt;/</span><span class="tag">CLabel</span><span class="punc">&gt;</span>
<span class="punc">&lt;/</span><span class="tag">CField</span><span class="punc">&gt;</span></code></pre>
                                    </div>
                                </div>
                            </section>

                            <section class="card">
                                <h2>CCheckboxGroup</h2>
                                <p class="doc">
                                    Wrap several checkboxes in <code>CCheckboxGroup</code> to share one <code>v-model</code>
                                    array and one auto-generated <code>name</code> across all of them — no manual bookkeeping
                                    of which value belongs to which field. Name the group with a native
                                    <code>&lt;legend&gt;</code>, the only element a <code>&lt;fieldset&gt;</code> takes its
                                    accessible name from — not a <code>CLabel</code>, which can only point at a control.
                                </p>
                                <div class="example">
                                    <CCheckboxGroup v-model="checkboxGroup">
                                        <legend>Options</legend>
                                        <CField v-for="opt in ['a', 'b', 'c']" :key="opt" class="check-row">
                                            <CCheckbox :value="opt"/>
                                            <CLabel>Option {{ opt.toUpperCase() }}</CLabel>
                                        </CField>
                                    </CCheckboxGroup>
                                    <p class="value">Value: <code>{{ checkboxGroup }}</code></p>
                                    <div class="code-block">
                                        <div class="code-block__header">
                                            <span class="code-block__label">Example</span>
                                            <span class="code-block__lang">vue</span>
                                        </div>
                                        <pre class="snippet"><code v-pre><span class="punc">&lt;</span><span class="tag">CCheckboxGroup</span> <span class="attr">v-model</span><span class="punc">=</span><span class="str">&quot;selected&quot;</span><span class="punc">&gt;</span>
  <span class="punc">&lt;</span><span class="tag">legend</span><span class="punc">&gt;</span>Options<span class="punc">&lt;/</span><span class="tag">legend</span><span class="punc">&gt;</span>
  <span class="punc">&lt;</span><span class="tag">CField</span><span class="punc">&gt;</span>
    <span class="punc">&lt;</span><span class="tag">CCheckbox</span> <span class="attr">value</span><span class="punc">=</span><span class="str">&quot;a&quot;</span><span class="punc">/&gt;</span>
    <span class="punc">&lt;</span><span class="tag">CLabel</span><span class="punc">&gt;</span>Option A<span class="punc">&lt;/</span><span class="tag">CLabel</span><span class="punc">&gt;</span>
  <span class="punc">&lt;/</span><span class="tag">CField</span><span class="punc">&gt;</span>
  <span class="punc">&lt;</span><span class="tag">CField</span><span class="punc">&gt;</span>
    <span class="punc">&lt;</span><span class="tag">CCheckbox</span> <span class="attr">value</span><span class="punc">=</span><span class="str">&quot;b&quot;</span><span class="punc">/&gt;</span>
    <span class="punc">&lt;</span><span class="tag">CLabel</span><span class="punc">&gt;</span>Option B<span class="punc">&lt;/</span><span class="tag">CLabel</span><span class="punc">&gt;</span>
  <span class="punc">&lt;/</span><span class="tag">CField</span><span class="punc">&gt;</span>
<span class="punc">&lt;/</span><span class="tag">CCheckboxGroup</span><span class="punc">&gt;</span></code></pre>
                                    </div>
                                </div>
                            </section>

                            <section class="card">
                                <h2>CCheckbox — indeterminate</h2>
                                <p class="doc">
                                    <code>indeterminate</code> is a DOM property, not an HTML attribute, so it's exposed as a
                                    prop and applied to the underlying input ref directly — the pattern that powers a
                                    "select all" checkbox reflecting a partial selection below.
                                </p>
                                <div class="example">
                                    <CField class="check-row">
                                        <CCheckbox v-model="allSelected" :indeterminate="someSelected"/>
                                        <CLabel>Select all</CLabel>
                                    </CField>
                                    <CCheckboxGroup v-model="fruits" class="sub-group">
                                        <legend>Fruits</legend>
                                        <CField v-for="opt in allFruits" :key="opt" class="check-row">
                                            <CCheckbox :value="opt"/>
                                            <CLabel>{{ opt }}</CLabel>
                                        </CField>
                                    </CCheckboxGroup>
                                    <p class="value">Value: <code>{{ fruits }}</code></p>
                                    <div class="code-block">
                                        <div class="code-block__header">
                                            <span class="code-block__label">Example</span>
                                            <span class="code-block__lang">vue</span>
                                        </div>
                                        <pre class="snippet"><code v-pre><span class="punc">&lt;</span><span class="tag">CField</span><span class="punc">&gt;</span>
  <span class="punc">&lt;</span><span class="tag">CCheckbox</span> <span class="attr">v-model</span><span class="punc">=</span><span class="str">&quot;allSelected&quot;</span> <span class="attr">:indeterminate</span><span class="punc">=</span><span class="str">&quot;someSelected&quot;</span><span class="punc">/&gt;</span>
  <span class="punc">&lt;</span><span class="tag">CLabel</span><span class="punc">&gt;</span>Select all<span class="punc">&lt;/</span><span class="tag">CLabel</span><span class="punc">&gt;</span>
<span class="punc">&lt;/</span><span class="tag">CField</span><span class="punc">&gt;</span></code></pre>
                                    </div>
                                </div>
                            </section>
                        </div>
                    </div>

                    <div class="group">
                        <h3 class="group-title">Radio</h3>
                        <div class="group-cards">
                            <section class="card">
                                <h2>CRadio</h2>
                                <p class="doc">
                                    Standalone <code>CRadio</code> accepts any value, compared by reference like a native
                                    Vue <code>v-model</code>. Pass a shared <code>name</code> manually when radios aren't
                                    wrapped in a group, as below.
                                </p>
                                <div class="example">
                                    <CField v-for="opt in ['a', 'b', 'c']" :key="opt" class="check-row">
                                        <CRadio v-model="radioStandalone" :value="opt" name="standalone-group"/>
                                        <CLabel>Option {{ opt.toUpperCase() }}</CLabel>
                                    </CField>
                                    <p class="value">Value: <code>{{ radioStandalone }}</code></p>
                                    <div class="code-block">
                                        <div class="code-block__header">
                                            <span class="code-block__label">Example</span>
                                            <span class="code-block__lang">vue</span>
                                        </div>
                                        <pre class="snippet"><code v-pre><span class="punc">&lt;</span><span class="tag">CField</span><span class="punc">&gt;</span>
  <span class="punc">&lt;</span><span class="tag">CRadio</span> <span class="attr">v-model</span><span class="punc">=</span><span class="str">&quot;choice&quot;</span> <span class="attr">value</span><span class="punc">=</span><span class="str">&quot;a&quot;</span> <span class="attr">name</span><span class="punc">=</span><span class="str">&quot;group&quot;</span><span class="punc">/&gt;</span>
  <span class="punc">&lt;</span><span class="tag">CLabel</span><span class="punc">&gt;</span>Option A<span class="punc">&lt;/</span><span class="tag">CLabel</span><span class="punc">&gt;</span>
<span class="punc">&lt;/</span><span class="tag">CField</span><span class="punc">&gt;</span></code></pre>
                                    </div>
                                </div>
                            </section>

                            <section class="card">
                                <h2>CRadioGroup</h2>
                                <p class="doc">
                                    Does for radios what <code>CCheckboxGroup</code> does for checkboxes: one
                                    <code>v-model</code>, one auto-generated <code>name</code> shared by every
                                    <code>CRadio</code> inside, wrapped in a semantic <code>&lt;fieldset&gt;</code> — named,
                                    as any fieldset should be, by a native <code>&lt;legend&gt;</code>.
                                </p>
                                <div class="example">
                                    <CRadioGroup v-model="radio" name="radio-group">
                                        <legend>Options</legend>
                                        <CField v-for="opt in ['a', 'b', 'c']" :key="opt" class="check-row">
                                            <CRadio :value="opt"/>
                                            <CLabel>Option {{ opt.toUpperCase() }}</CLabel>
                                        </CField>
                                    </CRadioGroup>
                                    <p class="value">Value: <code>{{ radio }}</code></p>
                                    <div class="code-block">
                                        <div class="code-block__header">
                                            <span class="code-block__label">Example</span>
                                            <span class="code-block__lang">vue</span>
                                        </div>
                                        <pre class="snippet"><code v-pre><span class="punc">&lt;</span><span class="tag">CRadioGroup</span> <span class="attr">v-model</span><span class="punc">=</span><span class="str">&quot;choice&quot;</span> <span class="attr">name</span><span class="punc">=</span><span class="str">&quot;group&quot;</span><span class="punc">&gt;</span>
  <span class="punc">&lt;</span><span class="tag">legend</span><span class="punc">&gt;</span>Options<span class="punc">&lt;/</span><span class="tag">legend</span><span class="punc">&gt;</span>
  <span class="punc">&lt;</span><span class="tag">CField</span><span class="punc">&gt;</span>
    <span class="punc">&lt;</span><span class="tag">CRadio</span> <span class="attr">value</span><span class="punc">=</span><span class="str">&quot;a&quot;</span><span class="punc">/&gt;</span>
    <span class="punc">&lt;</span><span class="tag">CLabel</span><span class="punc">&gt;</span>Option A<span class="punc">&lt;/</span><span class="tag">CLabel</span><span class="punc">&gt;</span>
  <span class="punc">&lt;/</span><span class="tag">CField</span><span class="punc">&gt;</span>
  <span class="punc">&lt;</span><span class="tag">CField</span><span class="punc">&gt;</span>
    <span class="punc">&lt;</span><span class="tag">CRadio</span> <span class="attr">value</span><span class="punc">=</span><span class="str">&quot;b&quot;</span><span class="punc">/&gt;</span>
    <span class="punc">&lt;</span><span class="tag">CLabel</span><span class="punc">&gt;</span>Option B<span class="punc">&lt;/</span><span class="tag">CLabel</span><span class="punc">&gt;</span>
  <span class="punc">&lt;/</span><span class="tag">CField</span><span class="punc">&gt;</span>
<span class="punc">&lt;/</span><span class="tag">CRadioGroup</span><span class="punc">&gt;</span></code></pre>
                                    </div>
                                </div>
                            </section>
                        </div>
                    </div>

                    <div class="group">
                        <h3 class="group-title">Select</h3>
                        <div class="group-cards">
                            <section class="card">
                                <h2>CSelect</h2>
                                <p class="doc">
                                    A native <code>&lt;select&gt;</code> wrapper: build the <code>&lt;option&gt;</code>s
                                    yourself through the default slot, and toggle multi-selection with the plain HTML
                                    <code>multiple</code> attribute — no extra prop or data shape to learn.
                                </p>
                                <p class="doc">
                                    When the list comes from data, the <code>options</code> prop spares you the
                                    <code>v-for</code> — see the next card.
                                </p>
                                <div class="example">
                                    <CField class="field">
                                        <CLabel>Pick one</CLabel>
                                        <CSelect v-model="select">
                                            <option value="">--</option>
                                            <option value="a">Option A</option>
                                            <option value="b">Option B</option>
                                            <option value="c">Option C</option>
                                        </CSelect>
                                    </CField>
                                    <CField class="field">
                                        <CLabel>Pick several</CLabel>
                                        <CSelect v-model="selectMultiple" multiple>
                                            <option value="a">Option A</option>
                                            <option value="b">Option B</option>
                                            <option value="c">Option C</option>
                                        </CSelect>
                                    </CField>
                                    <CField class="field">
                                        <CLabel>Pick with no initial value</CLabel>
                                        <CSelect v-model="selectMultipleUnset" multiple>
                                            <option value="a">Option A</option>
                                            <option value="b">Option B</option>
                                        </CSelect>
                                    </CField>
                                    <p class="value">Single: <code>{{ select }}</code></p>
                                    <p class="value">Multiple: <code>{{ selectMultiple }}</code></p>
                                    <p class="value">Without model: <code>{{ selectMultipleUnset }}</code></p>
                                    <div class="code-block">
                                        <div class="code-block__header">
                                            <span class="code-block__label">Example</span>
                                            <span class="code-block__lang">vue</span>
                                        </div>
                                        <pre class="snippet"><code v-pre><span class="punc">&lt;</span><span class="tag">CField</span><span class="punc">&gt;</span>
  <span class="punc">&lt;</span><span class="tag">CLabel</span><span class="punc">&gt;</span>Pick one<span class="punc">&lt;/</span><span class="tag">CLabel</span><span class="punc">&gt;</span>
  <span class="punc">&lt;</span><span class="tag">CSelect</span> <span class="attr">v-model</span><span class="punc">=</span><span class="str">&quot;value&quot;</span><span class="punc">&gt;</span>
    <span class="punc">&lt;</span><span class="tag">option</span> <span class="attr">value</span><span class="punc">=</span><span class="str">&quot;a&quot;</span><span class="punc">&gt;</span>Option A<span class="punc">&lt;/</span><span class="tag">option</span><span class="punc">&gt;</span>
  <span class="punc">&lt;/</span><span class="tag">CSelect</span><span class="punc">&gt;</span>
<span class="punc">&lt;/</span><span class="tag">CField</span><span class="punc">&gt;</span></code></pre>
                                    </div>
                                </div>
                            </section>

                            <section class="card">
                                <h2>CSelect — options prop</h2>
                                <p class="doc">
                                    Hand-writing <code>&lt;option&gt;</code> gets old once the list lives in your data, so
                                    <code>CSelect</code> also takes an <code>options</code> prop. An entry is either a
                                    <code>{ label, value, disabled? }</code> object or a bare string/number used as both.
                                    An entry carrying its own <code>options</code> array becomes an
                                    <code>&lt;optgroup&gt;</code>.
                                </p>
                                <p class="doc">
                                    The prop <strong>completes</strong> the slot, it doesn't replace it: slot content is
                                    rendered first, which is exactly where a placeholder belongs. Values are bound with
                                    <code>:value</code>, so a numeric <code>value</code> comes back as a number.
                                </p>
                                <div class="example">
                                    <CField class="field">
                                        <CLabel>Pick a fruit</CLabel>
                                        <CSelect v-model="selectOptions" :options="flatOptions">
                                            <option value="" disabled>Choose a fruit…</option>
                                        </CSelect>
                                    </CField>
                                    <CField class="field">
                                        <CLabel>Pick from a group</CLabel>
                                        <CSelect v-model="selectGrouped" :options="groupedOptions">
                                            <option value="">--</option>
                                        </CSelect>
                                    </CField>
                                    <p class="value">Flat: <code>{{ selectOptions }}</code></p>
                                    <p class="value">
                                        Grouped: <code>{{ selectGrouped }}</code> ({{ typeof selectGrouped }})
                                    </p>
                                    <div class="code-block">
                                        <div class="code-block__header">
                                            <span class="code-block__label">Example</span>
                                            <span class="code-block__lang">vue</span>
                                        </div>
                                        <pre class="snippet"><code v-pre><span class="punc">&lt;</span><span class="tag">CSelect</span> <span class="attr">v-model</span><span class="punc">=</span><span class="str">&quot;value&quot;</span> <span class="attr">:options</span><span class="punc">=</span><span class="str">&quot;[&#39;apple&#39;, { label: &#39;Banana&#39;, value: &#39;banana&#39; }]&quot;</span><span class="punc">&gt;</span>
  <span class="punc">&lt;</span><span class="tag">option</span> <span class="attr">value</span><span class="punc">=</span><span class="str">&quot;&quot;</span> <span class="attr">disabled</span><span class="punc">&gt;</span>Choose a fruit…<span class="punc">&lt;/</span><span class="tag">option</span><span class="punc">&gt;</span>
<span class="punc">&lt;/</span><span class="tag">CSelect</span><span class="punc">&gt;</span>

<span class="punc">&lt;</span><span class="tag">CSelect</span> <span class="attr">v-model</span><span class="punc">=</span><span class="str">&quot;value&quot;</span> <span class="attr">:options</span><span class="punc">=</span><span class="str">&quot;[{ label: &#39;Citrus&#39;, options: [&#39;lemon&#39;, &#39;orange&#39;] }]&quot;</span><span class="punc">/&gt;</span></code></pre>
                                    </div>
                                </div>
                            </section>
                        </div>
                    </div>

                    <div class="group">
                        <h3 class="group-title">File</h3>
                        <div class="group-cards">
                            <section class="card">
                                <h2>CFile</h2>
                                <p class="doc">
                                    Native file inputs don't play well with <code>v-model</code> — <code>CFile</code>
                                    bridges that gap, syncing the input's <code>FileList</code> to your model and clearing
                                    the native input whenever you reset that model programmatically. A list the app sets
                                    itself — a drop zone, a restored draft — lands in the native input too.
                                </p>
                                <div class="example">
                                    <CField class="field">
                                        <CLabel>Upload</CLabel>
                                        <CFile v-model="file"/>
                                    </CField>
                                    <div class="row">
                                        <CButton @click="file = null">Clear</CButton>
                                        <CButton @click="useGeneratedFile">Use a generated file</CButton>
                                    </div>
                                    <p class="value">File: <code>{{ file?.[0]?.name ?? 'none' }}</code></p>
                                    <div class="code-block">
                                        <div class="code-block__header">
                                            <span class="code-block__label">Example</span>
                                            <span class="code-block__lang">vue</span>
                                        </div>
                                        <pre class="snippet"><code v-pre><span class="punc">&lt;</span><span class="tag">CField</span><span class="punc">&gt;</span>
  <span class="punc">&lt;</span><span class="tag">CLabel</span><span class="punc">&gt;</span>Upload<span class="punc">&lt;/</span><span class="tag">CLabel</span><span class="punc">&gt;</span>
  <span class="punc">&lt;</span><span class="tag">CFile</span> <span class="attr">v-model</span><span class="punc">=</span><span class="str">&quot;file&quot;</span><span class="punc">/&gt;</span>
<span class="punc">&lt;/</span><span class="tag">CField</span><span class="punc">&gt;</span></code></pre>
                                    </div>
                                </div>
                            </section>
                        </div>
                    </div>
                </main>

                <main v-show="activeTab === 'composition'" data-tab="composition" class="sections">
                    <section class="card">
                        <h2>CField</h2>
                        <p class="doc">
                            <code>CField</code> is the glue: it generates one id, hands it to <code>CLabel</code> as
                            <code>for</code> and to the wrapped input as <code>id</code>, and wires
                            <code>aria-describedby</code> to every <code>CSupportingText</code> inside — all without you
                            writing <code>for</code>/<code>id</code>/<code>aria-describedby</code> anywhere yourself. Several
                            texts in one field are all referenced, in document order, so a permanent hint and a conditional
                            error can coexist instead of one hiding the other — and a text that appears later is still read
                            in the place it sits.
                        </p>
                        <div class="example">
                            <CField v-slot="{ id, describedBy }" class="field">
                                <CLabel>Auto-linked label</CLabel>
                                <CSupportingText v-if="showFieldNote" class="value">
                                    A note shown on demand — above the input, so it comes first in the list.
                                </CSupportingText>
                                <CInput v-model="fieldText" placeholder="Click the label to focus me..."/>
                                <CSupportingText class="value">
                                    Supporting text — wired to the input via <code>aria-describedby</code>.
                                </CSupportingText>
                                <CSupportingText class="value">
                                    A second one — both ids land in the same attribute.
                                </CSupportingText>
                                <CSupportingText as="span" class="value">
                                    A third one rendered as a <code>&lt;span&gt;</code> — same wiring, different tag.
                                </CSupportingText>
                                <p class="value">
                                    Generated id: <code>{{ id }}</code> — namespaced with a <code>cui-</code> prefix so it
                                    never collides with an id from your app or another library.
                                </p>
                                <p class="value">
                                    Resulting <code>aria-describedby</code>: <code>{{ describedBy }}</code> — a
                                    space-separated list, one id per supporting text.
                                </p>
                            </CField>
                            <div class="row">
                                <CButton @click="showFieldNote = !showFieldNote">Toggle the note</CButton>
                            </div>
                            <p class="value">No <code>for</code>/<code>id</code> written — the field links them automatically.</p>
                            <div class="code-block">
                                <div class="code-block__header">
                                    <span class="code-block__label">Example</span>
                                    <span class="code-block__lang">vue</span>
                                </div>
                                <pre class="snippet"><code v-pre><span class="punc">&lt;</span><span class="tag">CField</span><span class="punc">&gt;</span>
  <span class="punc">&lt;</span><span class="tag">CLabel</span><span class="punc">&gt;</span>Label<span class="punc">&lt;/</span><span class="tag">CLabel</span><span class="punc">&gt;</span>
  <span class="punc">&lt;</span><span class="tag">CInput</span> <span class="attr">v-model</span><span class="punc">=</span><span class="str">&quot;value&quot;</span><span class="punc">/&gt;</span>
  <span class="punc">&lt;</span><span class="tag">CSupportingText</span><span class="punc">&gt;</span>
    Supporting text, linked via aria-describedby.
  <span class="punc">&lt;/</span><span class="tag">CSupportingText</span><span class="punc">&gt;</span>
  <span class="punc">&lt;</span><span class="tag">CSupportingText</span><span class="punc">&gt;</span>
    A second one — both ids land in the same attribute.
  <span class="punc">&lt;/</span><span class="tag">CSupportingText</span><span class="punc">&gt;</span>
<span class="punc">&lt;/</span><span class="tag">CField</span><span class="punc">&gt;</span></code></pre>
                            </div>
                        </div>
                    </section>

                    <section class="card">
                        <h2>CForm — native validation</h2>
                        <p class="doc">
                            Browsers already validate forms — <code>required</code>, <code>type="email"</code>,
                            <code>minlength</code>, <code>pattern</code> — and localize the error messages for free.
                            <code>CForm</code>'s <code>validate</code> prop opts into that instead of reinventing it: it
                            suppresses the native error bubbles, blocks submit until <code>checkValidity()</code> passes,
                            and focuses the first invalid control. <code>CSupportingText validation</code> then shows that
                            browser-localized message live, as each field's validity changes — as a
                            <code>role="alert"</code> live region, so screen readers announce the message instead of it
                            changing silently. Resetting the form clears every message along with the values, and so does
                            a value the app writes itself — "Fill the email" below fires no input event, yet the error goes.
                        </p>
                        <p class="doc">
                            The native escape hatches keep working: a submit button carrying
                            <code>formnovalidate</code> skips validation for its own submission — the HTML spec puts the
                            no-validate state on the submitter, not only on the form. That's what "Save draft" does below:
                            it goes through with the fields still empty, while "Submit" stays blocked.
                        </p>
                        <p class="doc">
                            The browser can't know that two passwords must match. A <code>rule</code> feeds that kind of
                            constraint into its own validation rather than running beside it, so the pair below blocks
                            submission and shows its message exactly like a native error. The rule reads
                            <code>form.password</code>, so editing the first field re-checks the second on its own — no
                            watcher, no dependency list.
                        </p>
                        <div class="example">
                            <CForm validate @submit="onSubmit" @reset="resetForm">
                                <CField ref="nameFieldRef" class="field" :class="{ 'is-invalid': nameFieldRef?.invalid }">
                                    <CLabel>Name *</CLabel>
                                    <CInput v-model="form.name" placeholder="John Doe" required :rule="noDigits"/>
                                    <CSupportingText validation class="value">
                                        Your full name, as it should appear.
                                    </CSupportingText>
                                </CField>
                                <CField v-slot="{ invalid }" class="field">
                                    <CLabel>Email *</CLabel>
                                    <CInput v-model="form.email" type="email" placeholder="john@example.com" required
                                            :class="{ 'is-invalid': invalid }"/>
                                    <CSupportingText validation class="value">
                                        We never share your email.
                                    </CSupportingText>
                                </CField>
                                <CField class="field">
                                    <CLabel>Message</CLabel>
                                    <CTextarea v-model="form.message" placeholder="Your message..." maxlength="200"/>
                                    <CSupportingText validation class="value">
                                        Optional — 200 characters max.
                                    </CSupportingText>
                                </CField>
                                <CField class="field">
                                    <CLabel>Password</CLabel>
                                    <CInput v-model="form.password" type="password" placeholder="Choose a password"/>
                                    <CSupportingText validation class="value">
                                        Anything you like, here.
                                    </CSupportingText>
                                </CField>
                                <CField class="field">
                                    <CLabel>Confirm password</CLabel>
                                    <CInput v-model="form.confirm" type="password" placeholder="Repeat it"
                                            :rule="matchPassword"/>
                                    <CSupportingText validation class="value">
                                        Must match the password above.
                                    </CSupportingText>
                                </CField>
                                <CField class="field">
                                    <div class="check-row">
                                        <CCheckbox v-model="form.terms" required/>
                                        <CLabel>I accept the terms</CLabel>
                                    </div>
                                    <CSupportingText validation class="value">
                                        Required before submitting.
                                    </CSupportingText>
                                </CField>
                                <div class="row">
                                    <CButton type="submit">Submit</CButton>
                                    <CButton type="submit" formnovalidate>Save draft</CButton>
                                    <CButton type="reset">Reset</CButton>
                                    <CButton @click="form.email = 'john@example.com'">Fill the email</CButton>
                                </div>
                            </CForm>
                            <pre v-if="submitted" class="output">{{ submitted }}</pre>
                            <div class="code-block">
                                <div class="code-block__header">
                                    <span class="code-block__label">Example</span>
                                    <span class="code-block__lang">vue</span>
                                </div>
                                <pre class="snippet"><code v-pre><span class="punc">&lt;</span><span class="tag">CForm</span> <span class="attr">validate</span> <span class="attr">@submit</span><span class="punc">=</span><span class="str">&quot;onSubmit&quot;</span> <span class="attr">@reset</span><span class="punc">=</span><span class="str">&quot;resetForm&quot;</span><span class="punc">&gt;</span>
  <span class="punc">&lt;</span><span class="tag">CField</span> <span class="attr">ref</span><span class="punc">=</span><span class="str">&quot;nameFieldRef&quot;</span>
    <span class="attr">:class</span><span class="punc">=</span><span class="str">&quot;{ 'is-invalid': nameFieldRef?.invalid }&quot;</span><span class="punc">&gt;</span>
    <span class="punc">&lt;</span><span class="tag">CLabel</span><span class="punc">&gt;</span>Name *<span class="punc">&lt;/</span><span class="tag">CLabel</span><span class="punc">&gt;</span>
    <span class="punc">&lt;</span><span class="tag">CInput</span> <span class="attr">v-model</span><span class="punc">=</span><span class="str">&quot;form.name&quot;</span> <span class="attr">required</span><span class="punc">/&gt;</span>
    <span class="punc">&lt;</span><span class="tag">CSupportingText</span> <span class="attr">validation</span><span class="punc">&gt;</span>
      Your full name, as it should appear.
    <span class="punc">&lt;/</span><span class="tag">CSupportingText</span><span class="punc">&gt;</span>
  <span class="punc">&lt;/</span><span class="tag">CField</span><span class="punc">&gt;</span>
  <span class="punc">&lt;</span><span class="tag">CField</span> <span class="attr">v-slot</span><span class="punc">=</span><span class="str">&quot;{ invalid }&quot;</span><span class="punc">&gt;</span>
    <span class="punc">&lt;</span><span class="tag">CLabel</span><span class="punc">&gt;</span>Email *<span class="punc">&lt;/</span><span class="tag">CLabel</span><span class="punc">&gt;</span>
    <span class="punc">&lt;</span><span class="tag">CInput</span> <span class="attr">v-model</span><span class="punc">=</span><span class="str">&quot;form.email&quot;</span> <span class="attr">type</span><span class="punc">=</span><span class="str">&quot;email&quot;</span> <span class="attr">required</span>
      <span class="attr">:class</span><span class="punc">=</span><span class="str">&quot;{ 'is-invalid': invalid }&quot;</span><span class="punc">/&gt;</span>
    <span class="punc">&lt;</span><span class="tag">CSupportingText</span> <span class="attr">validation</span><span class="punc">&gt;</span>
      We never share your email.
    <span class="punc">&lt;/</span><span class="tag">CSupportingText</span><span class="punc">&gt;</span>
  <span class="punc">&lt;/</span><span class="tag">CField</span><span class="punc">&gt;</span>
  <span class="punc">&lt;</span><span class="tag">CField</span><span class="punc">&gt;</span>
    <span class="punc">&lt;</span><span class="tag">div</span><span class="punc">&gt;</span>
      <span class="punc">&lt;</span><span class="tag">CCheckbox</span> <span class="attr">v-model</span><span class="punc">=</span><span class="str">&quot;form.terms&quot;</span> <span class="attr">required</span><span class="punc">/&gt;</span>
      <span class="punc">&lt;</span><span class="tag">CLabel</span><span class="punc">&gt;</span>I accept the terms<span class="punc">&lt;/</span><span class="tag">CLabel</span><span class="punc">&gt;</span>
    <span class="punc">&lt;/</span><span class="tag">div</span><span class="punc">&gt;</span>
    <span class="punc">&lt;</span><span class="tag">CSupportingText</span> <span class="attr">validation</span><span class="punc">&gt;</span>
      Required before submitting.
    <span class="punc">&lt;/</span><span class="tag">CSupportingText</span><span class="punc">&gt;</span>
  <span class="punc">&lt;/</span><span class="tag">CField</span><span class="punc">&gt;</span>
  <span class="punc">&lt;</span><span class="tag">CButton</span> <span class="attr">type</span><span class="punc">=</span><span class="str">&quot;submit&quot;</span><span class="punc">&gt;</span>Submit<span class="punc">&lt;/</span><span class="tag">CButton</span><span class="punc">&gt;</span>
  <span class="punc">&lt;</span><span class="tag">CButton</span> <span class="attr">type</span><span class="punc">=</span><span class="str">&quot;submit&quot;</span> <span class="attr">formnovalidate</span><span class="punc">&gt;</span>Save draft<span class="punc">&lt;/</span><span class="tag">CButton</span><span class="punc">&gt;</span>
  <span class="punc">&lt;</span><span class="tag">CButton</span> <span class="attr">type</span><span class="punc">=</span><span class="str">&quot;reset&quot;</span><span class="punc">&gt;</span>Reset<span class="punc">&lt;/</span><span class="tag">CButton</span><span class="punc">&gt;</span>
<span class="punc">&lt;/</span><span class="tag">CForm</span><span class="punc">&gt;</span></code></pre>
                            </div>
                        </div>
                    </section>

                    <section class="card">
                        <h2>CField — a control it doesn't own</h2>
                        <p class="doc">
                            <code>CLabel</code> and <code>CInput</code> resolve the field id by injection — something a plain
                            <code>&lt;input&gt;</code> or a third-party date picker can't do. The default slot hands out
                            <code>id</code>, <code>describedBy</code> and <code>invalid</code> so you can bind them yourself:
                            the label, the supporting texts and the invalid state keep working on a control the library never
                            wraps. A third-party component only ends up accessible if it forwards that id down to its real
                            input, so check its API — <code>uid</code>, <code>input-id</code>, <code>inputProps</code> — rather
                            than assuming a plain <code>id</code> lands on the right element.
                        </p>
                        <div class="example">
                            <CForm validate>
                                <CField v-slot="{ id, describedBy, invalid }" class="field">
                                    <CLabel>Birthdate — native input, wired by hand</CLabel>
                                    <input :id="id" v-model="nativeDate" type="date" :aria-describedby="describedBy"
                                           :aria-invalid="invalid || undefined" required/>
                                    <CSupportingText validation class="value">
                                        Not a Charpente component — still labelled, described and flagged.
                                    </CSupportingText>
                                    <p class="value">
                                        Bound by hand: <code>id="{{ id }}"</code>,
                                        <code>aria-describedby="{{ describedBy }}"</code>.
                                    </p>
                                </CField>
                                <div class="row">
                                    <CButton type="submit">Validate the date</CButton>
                                </div>
                            </CForm>
                            <p class="value">Value: <code>{{ nativeDate || 'none' }}</code></p>
                            <div class="code-block">
                                <div class="code-block__header">
                                    <span class="code-block__label">Example</span>
                                    <span class="code-block__lang">vue</span>
                                </div>
                                <pre class="snippet"><code v-pre><span class="punc">&lt;</span><span class="tag">CField</span> <span class="attr">v-slot</span><span class="punc">=</span><span class="str">&quot;{ id, describedBy, invalid }&quot;</span><span class="punc">&gt;</span>
  <span class="punc">&lt;</span><span class="tag">CLabel</span><span class="punc">&gt;</span>Birthdate<span class="punc">&lt;/</span><span class="tag">CLabel</span><span class="punc">&gt;</span>
  <span class="punc">&lt;</span><span class="tag">input</span> <span class="attr">:id</span><span class="punc">=</span><span class="str">&quot;id&quot;</span> <span class="attr">v-model</span><span class="punc">=</span><span class="str">&quot;date&quot;</span> <span class="attr">type</span><span class="punc">=</span><span class="str">&quot;date&quot;</span>
    <span class="attr">:aria-describedby</span><span class="punc">=</span><span class="str">&quot;describedBy&quot;</span>
    <span class="attr">:aria-invalid</span><span class="punc">=</span><span class="str">&quot;invalid || undefined&quot;</span> <span class="attr">required</span><span class="punc">/&gt;</span>
  <span class="punc">&lt;</span><span class="tag">CSupportingText</span> <span class="attr">validation</span><span class="punc">&gt;</span>
    Not a Charpente component — still wired.
  <span class="punc">&lt;/</span><span class="tag">CSupportingText</span><span class="punc">&gt;</span>
<span class="punc">&lt;/</span><span class="tag">CField</span><span class="punc">&gt;</span></code></pre>
                            </div>
                        </div>
                    </section>
                    <section class="section">
                        <h2>Self-wired groups</h2>
                        <p>
                            <code>CRadioGroup</code> and <code>CCheckboxGroup</code> need no <code>CField</code> around
                            them: the <code>&lt;fieldset&gt;</code> is described and flagged by itself.
                        </p>
                        <div class="example">
                            <CForm validate>
                                <CRadioGroup v-model="selfPlan" class="self-radio" legend="Plan">
                                    <CField class="check-row">
                                        <CRadio value="free" required/>
                                        <CLabel>Free</CLabel>
                                    </CField>
                                    <CField class="check-row">
                                        <CRadio value="pro" required/>
                                        <CLabel>Pro</CLabel>
                                    </CField>
                                    <CSupportingText validation class="value">Change it whenever you want.</CSupportingText>
                                </CRadioGroup>
                                <div class="row">
                                    <CButton type="submit">Validate the plan</CButton>
                                    <CButton type="reset">Clear the plan</CButton>
                                </div>
                            </CForm>
                            <CForm validate>
                                <CCheckboxGroup v-model="selfTags" class="self-checkbox" name="self-tags" legend="Tags">
                                    <CLabel class="check-row"><CCheckbox value="a" :rule="atLeastOne"/> Alpha</CLabel>
                                    <CLabel class="check-row"><CCheckbox value="b"/> Beta</CLabel>
                                    <CSupportingText validation class="value">Choose the tags that apply.</CSupportingText>
                                </CCheckboxGroup>
                                <div class="row">
                                    <CButton type="submit">Validate the tags</CButton>
                                    <CButton type="reset">Clear the tags</CButton>
                                </div>
                            </CForm>
                        </div>
                    </section>

                    <section class="card">
                        <h2>CField — several controls</h2>
                        <p class="doc">
                            A field can hold more than one control, like a date range. It stays invalid until every
                            control it flagged is valid again.
                        </p>
                        <div class="example">
                            <CForm validate>
                                <CField v-slot="{ invalid }" class="field range-field">
                                    <CLabel>Stay</CLabel>
                                    <CInput placeholder="From" required :class="{ 'is-invalid': invalid }"/>
                                    <CInput id="stay-to" placeholder="To" required :class="{ 'is-invalid': invalid }"/>
                                    <CSupportingText validation class="value">
                                        Both dates are required.
                                    </CSupportingText>
                                </CField>
                                <div class="row">
                                    <CButton type="submit">Book</CButton>
                                </div>
                            </CForm>
                        </div>
                    </section>
                </main>

                <main v-if="activeTab === 'scenarios'" data-tab="scenarios" class="sections">
                    <p class="doc">
                        One example per documented behaviour the other tabs don't show, kept bare on purpose: this tab is
                        what the end-to-end suite drives.
                    </p>

                    <section class="card" data-testid="sc-button">
                        <h2>CButton — types and components</h2>
                        <div class="example">
                            <CForm class="row" @submit="buttonSubmits++">
                                <CButton @click="buttonClicks++">Plain button</CButton>
                                <CButton type="submit">Explicit submit</CButton>
                                <CButton type="reset">Explicit reset</CButton>
                                <CInput aria-label="Cleared by reset"/>
                            </CForm>
                            <div class="row">
                                <CButton ref="componentButton" :as="FakeLink">Component link</CButton>
                                <CButton as="span" data-testid="span-button">Span button</CButton>
                            </div>
                            <p class="value">Clicks: <code data-testid="button-clicks">{{ buttonClicks }}</code></p>
                            <p class="value">Submits: <code data-testid="button-submits">{{ buttonSubmits }}</code></p>
                            <p class="value">
                                Component el: <code data-testid="component-button-tag">{{ componentButtonTag }}</code>
                            </p>
                        </div>
                    </section>

                    <section class="card" data-testid="sc-label">
                        <h2>CLabel — for, wrapping and el</h2>
                        <div class="example">
                            <CField class="field">
                                <CLabel for="sc-label-target">Explicit for wins</CLabel>
                                <CInput aria-label="Field control"/>
                            </CField>
                            <input id="sc-label-target" placeholder="Explicit target"/>
                            <CField class="field">
                                <CLabel for="">Empty for falls back</CLabel>
                                <CInput/>
                            </CField>
                            <CLabel ref="exposedLabel" class="field">
                                Wrapping label
                                <CInput placeholder="Wrapped control"/>
                            </CLabel>
                            <p class="value">Label el: <code data-testid="label-tag">{{ exposedLabelTag }}</code></p>
                        </div>
                    </section>

                    <section class="card" data-testid="sc-input">
                        <h2>CInput — precedence and el</h2>
                        <div class="example">
                            <CField id="sc-explicit-field" class="field" data-testid="explicit-field">
                                <CLabel>Field with an explicit id</CLabel>
                                <CInput/>
                            </CField>
                            <CField class="field">
                                <CLabel for="sc-own-id">Control with its own id</CLabel>
                                <CInput id="sc-own-id"/>
                            </CField>
                            <CField class="field">
                                <CLabel>Own description</CLabel>
                                <CInput aria-describedby="sc-external-hint"/>
                                <CSupportingText>Field hint, not referenced.</CSupportingText>
                            </CField>
                            <p id="sc-external-hint" class="value">External hint.</p>
                            <CForm validate>
                                <CField class="field">
                                    <CLabel>Forced valid</CLabel>
                                    <CInput required aria-invalid="false"/>
                                </CField>
                                <CField class="field">
                                    <CLabel>Conditional flag</CLabel>
                                    <CInput required :aria-invalid="undefined"/>
                                </CField>
                                <CButton type="submit">Check precedence</CButton>
                            </CForm>
                            <div class="row">
                                <CInput ref="focusTarget" aria-label="Focus target"/>
                                <CButton @click="focusTarget?.el?.focus()">Focus through the ref</CButton>
                            </div>
                        </div>
                    </section>

                    <section class="card" data-testid="sc-null-model">
                        <h2>CInput and CSelect — a null model</h2>
                        <div class="example">
                            <CField class="field">
                                <CLabel>City</CLabel>
                                <CInput v-model="nullableCity"/>
                            </CField>
                            <CField class="field">
                                <CLabel>Size</CLabel>
                                <CSelect v-model="nullableSize" :options="['S', 'M', 'L']"/>
                            </CField>
                            <CButton @click="nullableCity = null; nullableSize = null">Clear to null</CButton>
                            <p class="value">Value: <code>{{ JSON.stringify([nullableCity, nullableSize]) }}</code></p>
                        </div>
                    </section>

                    <section class="card" data-testid="sc-group-models">
                        <h2>Groups — a null list and boolean radios</h2>
                        <div class="example">
                            <CCheckboxGroup v-model="nullableTags" legend="Tags">
                                <CField class="check-row">
                                    <CCheckbox value="a"/>
                                    <CLabel>Alpha</CLabel>
                                </CField>
                                <CField class="check-row">
                                    <CCheckbox value="b"/>
                                    <CLabel>Beta</CLabel>
                                </CField>
                            </CCheckboxGroup>
                            <p class="value">Tags: <code data-testid="tags-value">{{ JSON.stringify(nullableTags) }}</code></p>
                            <CRadioGroup v-model="newsletter" legend="Newsletter">
                                <CField class="check-row">
                                    <CRadio :value="true"/>
                                    <CLabel>Yes</CLabel>
                                </CField>
                                <CField class="check-row">
                                    <CRadio :value="false"/>
                                    <CLabel>No</CLabel>
                                </CField>
                            </CRadioGroup>
                            <p class="value">
                                Newsletter: <code data-testid="newsletter-value">{{ JSON.stringify(newsletter) }}</code>
                            </p>
                        </div>
                    </section>

                    <section class="card" data-testid="sc-indeterminate-model">
                        <h2>CCheckbox — v-model:indeterminate</h2>
                        <div class="example">
                            <CField class="check-row">
                                <CCheckbox v-model="mixedChecked" v-model:indeterminate="mixed"/>
                                <CLabel>Mixed box</CLabel>
                            </CField>
                            <CButton @click="mixed = true">Mix again</CButton>
                            <p class="value">Indeterminate: <code>{{ mixed }}</code></p>
                        </div>
                    </section>

                    <section class="card" data-testid="sc-textarea">
                        <h2>CTextarea — modifiers and validation</h2>
                        <div class="example">
                            <CField class="field">
                                <CLabel>Trimmed note</CLabel>
                                <CTextarea v-model.trim="noteTrim"/>
                            </CField>
                            <CField class="field">
                                <CLabel>Lazy note</CLabel>
                                <CTextarea v-model.lazy="noteLazy"/>
                            </CField>
                            <CField class="field">
                                <CLabel>Numeric note</CLabel>
                                <CTextarea v-model.number="noteNumber"/>
                            </CField>
                            <p class="value">Trimmed: <code data-testid="note-trim">[{{ noteTrim }}]</code></p>
                            <p class="value">Lazy: <code data-testid="note-lazy">{{ noteLazy }}</code></p>
                            <p class="value">
                                Numeric: <code data-testid="note-number">{{ noteNumber }} ({{ typeof noteNumber }})</code>
                            </p>
                            <CForm validate @submit="noteSent = true">
                                <CField class="field">
                                    <CLabel>Required note</CLabel>
                                    <CTextarea v-model="noteRequired" required :rule="noSpam"/>
                                    <CSupportingText validation class="value">Anything but spam.</CSupportingText>
                                </CField>
                                <CButton type="submit">Send the note</CButton>
                            </CForm>
                            <p class="value">Sent: <code data-testid="note-sent">{{ noteSent }}</code></p>
                        </div>
                    </section>

                    <section class="card" data-testid="sc-text">
                        <h2>CSupportingText — ids, live regions and el</h2>
                        <div class="example">
                            <CSupportingText data-testid="standalone-text">Standalone hint.</CSupportingText>
                            <CSupportingText validation data-testid="lone-validation-text">
                                Lone validation text.
                            </CSupportingText>
                            <CField class="field">
                                <CLabel>Described control</CLabel>
                                <CInput/>
                                <CSupportingText id="sc-own-text-id">Own id hint.</CSupportingText>
                                <CSupportingText validation aria-live="assertive" data-testid="assertive-text">
                                    Assertive hint.
                                </CSupportingText>
                                <CSupportingText v-if="showExtraHint" data-testid="extra-hint">Removable hint.</CSupportingText>
                            </CField>
                            <CField class="field">
                                <CLabel>Single hint control</CLabel>
                                <CInput/>
                                <CSupportingText v-if="showOnlyHint" ref="exposedText" as="span">Only hint.</CSupportingText>
                            </CField>
                            <div class="row">
                                <CButton @click="showExtraHint = !showExtraHint">Toggle the removable hint</CButton>
                                <CButton @click="showOnlyHint = !showOnlyHint">Toggle the only hint</CButton>
                            </div>
                            <p class="value">Text el: <code data-testid="text-tag">{{ exposedTextTag }}</code></p>
                        </div>
                    </section>

                    <section class="card" data-testid="sc-checkbox">
                        <h2>CCheckbox — switch and array model</h2>
                        <div class="example">
                            <CField class="check-row">
                                <CCheckbox v-model="switchOn" role="switch"/>
                                <CLabel>Notifications</CLabel>
                            </CField>
                            <CField v-for="opt in ['x', 'y']" :key="opt" class="check-row">
                                <CCheckbox v-model="standaloneList" :value="opt"/>
                                <CLabel>Standalone {{ opt }}</CLabel>
                            </CField>
                            <p class="value">Switch: <code data-testid="switch-value">{{ switchOn }}</code></p>
                            <p class="value">List: <code data-testid="standalone-list">{{ standaloneList }}</code></p>
                        </div>
                    </section>

                    <section class="card" data-testid="sc-checkbox-group">
                        <h2>CCheckboxGroup — limits, names, disabled and wiring</h2>
                        <div class="example">
                            <CForm validate @submit="perksSaved = true">
                                <CCheckboxGroup ref="perksGroup" v-model="perks" name="perks" legend="Perks">
                                    <CField class="check-row">
                                        <CCheckbox value="gym" :rule="atMostTwo"/>
                                        <CLabel>Gym</CLabel>
                                    </CField>
                                    <CField class="check-row">
                                        <CCheckbox value="transit"/>
                                        <CLabel>Transit</CLabel>
                                    </CField>
                                    <CField class="check-row">
                                        <CCheckbox value="lunch" name="meal"/>
                                        <CLabel>Lunch</CLabel>
                                    </CField>
                                    <CSupportingText validation class="value">Two at most.</CSupportingText>
                                </CCheckboxGroup>
                                <CButton type="submit">Save the perks</CButton>
                            </CForm>
                            <p class="value">Perks: <code data-testid="perks-value">{{ perks }}</code></p>
                            <p class="value">Saved: <code data-testid="perks-saved">{{ perksSaved }}</code></p>
                            <p class="value">
                                Exposed: <code data-testid="perks-exposed">{{ perksGroup?.invalid }} / {{ perksGroup?.message }}</code>
                            </p>

                            <CCheckboxGroup v-model="wholeDisabled" disabled legend="Disabled group">
                                <CField v-for="opt in ['a', 'b']" :key="opt" class="check-row">
                                    <CCheckbox :value="opt"/>
                                    <CLabel>Whole {{ opt }}</CLabel>
                                </CField>
                            </CCheckboxGroup>
                            <CCheckboxGroup v-model="partlyDisabled" legend="Disabled item">
                                <CField class="check-row">
                                    <CCheckbox value="a"/>
                                    <CLabel>Partly a</CLabel>
                                </CField>
                                <CField class="check-row">
                                    <CCheckbox value="b" disabled/>
                                    <CLabel>Partly b</CLabel>
                                </CField>
                            </CCheckboxGroup>
                            <p class="value">Partly: <code data-testid="partly-value">{{ partlyDisabled }}</code></p>

                            <CField class="field">
                                <CCheckboxGroup v-model="wrappedGroup" legend="Wrapped group">
                                    <CLabel class="check-row"><CCheckbox value="x"/> Ex</CLabel>
                                    <CLabel class="check-row"><CCheckbox value="y"/> Why</CLabel>
                                </CCheckboxGroup>
                                <CSupportingText class="value">Hint owned by the outer field.</CSupportingText>
                            </CField>

                            <CCheckboxGroup v-model="itemHinted" legend="Item hints">
                                <CField class="check-row">
                                    <CCheckbox value="pro"/>
                                    <CLabel>Pro</CLabel>
                                    <CSupportingText as="span" class="value">Billed yearly.</CSupportingText>
                                </CField>
                            </CCheckboxGroup>
                        </div>
                    </section>

                    <section class="card" data-testid="sc-radio">
                        <h2>CRadio — names, keyboard, rules and values</h2>
                        <div class="example">
                            <CButton>Before the sizes</CButton>
                            <CRadioGroup v-model="size" legend="Size">
                                <CField v-for="opt in ['s', 'm', 'l']" :key="opt" class="check-row">
                                    <CRadio :value="opt"/>
                                    <CLabel>Size {{ opt.toUpperCase() }}</CLabel>
                                </CField>
                            </CRadioGroup>
                            <p class="value">Size: <code data-testid="size-value">{{ size }}</code></p>

                            <CForm validate @submit="seatBooked = true">
                                <CRadioGroup v-model="seat" name="seat" legend="Seat">
                                    <CLabel class="check-row"><CRadio value="window" required :rule="noMiddle"/> Window</CLabel>
                                    <CLabel class="check-row"><CRadio value="middle" required/> Middle</CLabel>
                                    <CSupportingText validation class="value">Choose a seat, then submit.</CSupportingText>
                                </CRadioGroup>
                                <CButton type="submit">Book the seat</CButton>
                            </CForm>
                            <p class="value">Booked: <code data-testid="seat-booked">{{ seatBooked }}</code></p>

                            <CRadioGroup v-model="disabledSize" disabled legend="Disabled sizes">
                                <CField v-for="opt in ['s', 'm']" :key="opt" class="check-row">
                                    <CRadio :value="opt"/>
                                    <CLabel>Locked {{ opt.toUpperCase() }}</CLabel>
                                </CField>
                            </CRadioGroup>
                            <CRadioGroup v-model="partlyDisabledSize" legend="Partly disabled sizes">
                                <CField class="check-row">
                                    <CRadio value="s"/>
                                    <CLabel>Open S</CLabel>
                                </CField>
                                <CField class="check-row">
                                    <CRadio value="m" disabled/>
                                    <CLabel>Sold-out M</CLabel>
                                </CField>
                                <CField class="check-row">
                                    <CRadio value="l"/>
                                    <CLabel>Open L</CLabel>
                                </CField>
                            </CRadioGroup>
                            <p class="value">
                                Partly: <code data-testid="partly-size-value">{{ partlyDisabledSize }}</code>
                            </p>

                            <fieldset>
                                <legend>Object plans</legend>
                                <CField v-for="plan in objectPlans" :key="plan.id" class="check-row">
                                    <CRadio v-model="pickedPlan" :value="plan" name="sc-plan-object"/>
                                    <CLabel>{{ plan.label }}</CLabel>
                                </CField>
                            </fieldset>
                            <p class="value">Plan id: <code data-testid="plan-value">{{ pickedPlan?.id ?? 'none' }}</code></p>
                        </div>
                    </section>

                    <section class="card" data-testid="sc-select">
                        <h2>CSelect — validation, runtime options and unbound multiple</h2>
                        <div class="example">
                            <CForm validate @submit="countrySaved = true">
                                <CField class="field">
                                    <CLabel>Destination</CLabel>
                                    <CSelect v-model="country" required :rule="noMars">
                                        <option value="">Choose…</option>
                                        <option value="fr">France</option>
                                        <option value="mars">Mars</option>
                                    </CSelect>
                                    <CSupportingText validation class="value">Where to ship.</CSupportingText>
                                </CField>
                                <CButton type="submit">Ship</CButton>
                            </CForm>
                            <p class="value">Shipped: <code data-testid="country-saved">{{ countrySaved }}</code></p>

                            <CField class="field">
                                <CLabel>Reordered fruit</CLabel>
                                <CSelect v-model="reorderPick" :options="reorderOptions"/>
                            </CField>
                            <div class="row">
                                <CButton @click="reverseOptions">Reverse the options</CButton>
                                <CButton @click="dropFirstOption">Drop the apple</CButton>
                                <CButton @click="reorderPick = 'cherry'">Pick cherry by code</CButton>
                            </div>
                            <p class="value">Reordered: <code data-testid="reorder-value">{{ reorderPick }}</code></p>

                            <CField class="field">
                                <CLabel>Unbound multiple</CLabel>
                                <CSelect multiple :options="['red', 'green', 'blue']"/>
                            </CField>
                        </div>
                    </section>

                    <section class="card" data-testid="sc-file">
                        <h2>CFile — multiple, accept and validation</h2>
                        <div class="example">
                            <CField class="field">
                                <CLabel>Attachments</CLabel>
                                <CFile v-model="files" multiple accept=".txt"/>
                            </CField>
                            <p class="value">
                                Attachments: <code data-testid="files-value">{{ files ? Array.from(files, (item) => item.name).join(', ') : 'none' }}</code>
                            </p>
                            <CForm validate @submit="avatarSaved = true">
                                <CField class="field">
                                    <CLabel>Avatar</CLabel>
                                    <CFile v-model="avatar" required :rule="maxTenBytes"/>
                                    <CSupportingText validation class="value">A tiny file.</CSupportingText>
                                </CField>
                                <CButton type="submit">Upload the avatar</CButton>
                            </CForm>
                            <p class="value">Uploaded: <code data-testid="avatar-saved">{{ avatarSaved }}</code></p>
                        </div>
                    </section>

                    <section class="card" data-testid="sc-form">
                        <h2>CForm — ids, events, novalidate and el</h2>
                        <div class="example">
                            <CForm id="sc-explicit-form" ref="exposedForm" validate @submit="formSubmits++"
                                   @invalid-submit="formRefusals++">
                                <CField class="field">
                                    <CLabel>Required entry</CLabel>
                                    <CInput required/>
                                </CField>
                                <CButton type="submit">Send the entry</CButton>
                            </CForm>
                            <div class="row">
                                <CButton @click="exposedForm?.el?.requestSubmit()">Submit through the ref</CButton>
                                <CButton @click="exposedForm?.el?.reset()">Reset through the ref</CButton>
                            </div>
                            <p class="value">Submits: <code data-testid="form-submits">{{ formSubmits }}</code></p>
                            <p class="value">Refusals: <code data-testid="form-refusals">{{ formRefusals }}</code></p>

                            <CForm data-testid="native-form" @submit="nativeSubmits++">
                                <CField class="field">
                                    <CLabel>Natively required</CLabel>
                                    <CInput required/>
                                </CField>
                                <CButton type="submit">Send natively</CButton>
                            </CForm>
                            <p class="value">Native submits: <code data-testid="native-submits">{{ nativeSubmits }}</code></p>

                            <CForm data-testid="novalidate-form" novalidate @submit="novalidateSubmits++">
                                <CField class="field">
                                    <CLabel>Unchecked entry</CLabel>
                                    <CInput required/>
                                </CField>
                                <CButton type="submit">Send unchecked</CButton>
                            </CForm>
                            <p class="value">
                                Unchecked submits: <code data-testid="novalidate-submits">{{ novalidateSubmits }}</code>
                            </p>
                        </div>
                    </section>

                    <section class="card" data-testid="sc-field">
                        <h2>CField — slot message, exposed state and foreign widgets</h2>
                        <div class="example">
                            <CForm validate>
                                <CField ref="messageField" v-slot="{ invalid, message }" class="field">
                                    <CLabel>Slot-driven</CLabel>
                                    <CInput required/>
                                    <div contenteditable="true" role="textbox" aria-label="Rich text" class="value"/>
                                    <p class="value">
                                        Slot: <code data-testid="slot-state">{{ invalid }} / {{ message }}</code>
                                    </p>
                                </CField>
                                <CButton type="submit">Check the slot</CButton>
                            </CForm>
                            <p class="value">
                                Exposed: <code data-testid="field-exposed">{{ messageField?.invalid }} / {{ messageField?.message }}</code>
                            </p>
                        </div>
                    </section>

                    <section class="card" data-testid="sc-field-release">
                        <h2>CField — a control locked or removed after its rejection</h2>
                        <div class="example">
                            <CForm validate>
                                <CField v-slot="{ invalid, message }" class="field">
                                    <CLabel>Lockable</CLabel>
                                    <CInput :rule="alwaysRejected" :disabled="lockedState === 'disabled'"
                                            :readonly="lockedState === 'readonly'"/>
                                    <p class="value">
                                        Slot: <code data-testid="lockable-state">{{ invalid }} / {{ message }}</code>
                                    </p>
                                </CField>
                                <CField v-slot="{ invalid, message }" class="field">
                                    <template v-if="showRemovable">
                                        <CLabel>Removable</CLabel>
                                        <CInput required/>
                                    </template>
                                    <p class="value">
                                        Slot: <code data-testid="removable-state">{{ invalid }} / {{ message }}</code>
                                    </p>
                                </CField>
                                <CButton type="submit">Check both</CButton>
                                <CButton @click="lockedState = 'disabled'">Disable</CButton>
                                <CButton @click="lockedState = 'readonly'">Make readonly</CButton>
                                <CButton @click="showRemovable = false">Remove</CButton>
                            </CForm>
                        </div>
                    </section>

                    <section class="card" data-testid="sc-warnings">
                        <h2>Development warnings</h2>
                        <div class="example">
                            <CButton @click="showMisuse = !showMisuse">Mount the misuse examples</CButton>
                            <template v-if="showMisuse">
                                <CRadioGroup v-model="misuseRadio" legend="Misused radios">
                                    <CLabel><CRadio v-model="misuseRadio" value="a"/> Radio with its own model</CLabel>
                                </CRadioGroup>
                                <CCheckboxGroup v-model="misuseChecks" legend="Misused checkboxes">
                                    <CLabel><CCheckbox v-model="misuseCheck" value="a"/> Checkbox with its own model</CLabel>
                                </CCheckboxGroup>
                                <CRadioGroup legend="Unlinked label">
                                    <CRadio value="z" aria-label="Zed"/>
                                    <CLabel>Zed</CLabel>
                                </CRadioGroup>
                                <CField>
                                    <CLabel>Two controls in one field</CLabel>
                                    <CInput/>
                                    <CInput/>
                                </CField>
                            </template>
                        </div>
                    </section>
                </main>

                <p v-if="query && !shown" class="empty">No card matches “{{ query }}”. Press Escape to clear the filter.</p>
            </div>
        </div>
    </div>
</template>

<style>
/* The playground's chrome follows the docs brand (plum to coral). Every colour is
   written with light-dark(), so `color-scheme` alone — set by the scheme switcher
   on <html> — repaints the page and the native controls together. */
:root {
    color-scheme: light dark;

    --bg: light-dark(#f7f5f6, #0f0d0e);
    --bg-raised: light-dark(#fff, #1a1719);
    --bg-example: light-dark(#fbfafa, #141113);
    --bg-glass: light-dark(rgb(247 245 246 / 78%), rgb(15 13 14 / 72%));
    --border: light-dark(#e8e3e6, #2d282b);
    --border-strong: light-dark(#d9d1d6, #3d363a);
    --text: light-dark(#1b1619, #f3eff1);
    --text-muted: light-dark(#6b6267, #a69ca1);
    --accent: light-dark(#a3386a, #e07aa3);
    --accent-soft: light-dark(#f8ebf1, #2a1820);
    --coral: light-dark(#d64b45, #ff8a80);
    --code-bg: light-dark(#f1edef, #241f22);
    --danger: light-dark(#d1242f, #ff6b6b);
    --shadow: light-dark(0 1px 2px rgb(27 22 25 / 4%), 0 4px 16px rgb(27 22 25 / 4%), 0 1px 2px rgb(0 0 0 / 30%));
    --radius: 14px;
    --topbar: 60px;
    --mono: ui-monospace, 'Cascadia Code', 'SF Mono', Menlo, monospace;
}

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

html {
    scroll-padding-top: calc(var(--topbar) + 1rem);
}

body {
    background:
        radial-gradient(60rem 30rem at 100% -10%, color-mix(in srgb, var(--coral) 9%, transparent), transparent),
        radial-gradient(50rem 30rem at -10% -10%, color-mix(in srgb, var(--accent) 10%, transparent), transparent),
        var(--bg);
    background-attachment: fixed;
    color: var(--text);
    font-family: system-ui, -apple-system, 'Segoe UI', sans-serif;
    font-size: 15px;
    line-height: 1.5;
    accent-color: var(--accent);
    -webkit-font-smoothing: antialiased;
}

svg { flex: none; }

/* A display set on a class would otherwise beat the attribute: the filter hides cards with it. */
[hidden] { display: none !important; }

:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
}

/* ── Top bar ─────────────────────────────────────────── */

.topbar {
    position: sticky;
    top: 0;
    z-index: 10;
    height: var(--topbar);
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    gap: 1rem;
    padding: 0 clamp(1rem, 3vw, 2rem);
    background: var(--bg-glass);
    backdrop-filter: blur(14px) saturate(1.4);
    border-bottom: 1px solid var(--border);
}

.brand {
    display: flex;
    align-items: center;
    gap: .6rem;
    min-width: 0;
}

.brand-mark {
    width: 26px;
    height: 26px;
}

.brand-name {
    font-weight: 700;
    letter-spacing: -.01em;
    white-space: nowrap;
}

.badge {
    font-size: .68rem;
    font-weight: 600;
    letter-spacing: .04em;
    text-transform: uppercase;
    color: var(--accent);
    background: var(--accent-soft);
    padding: .15rem .5rem;
    border-radius: 999px;
}

.tabs {
    display: flex;
    gap: 2px;
    padding: 3px;
    background: var(--code-bg);
    border: 1px solid var(--border);
    border-radius: 999px;
}

.tab {
    appearance: none;
    border: none;
    background: none;
    cursor: pointer;
    font: inherit;
    font-size: .85rem;
    font-weight: 600;
    color: var(--text-muted);
    padding: .38rem .95rem;
    border-radius: 999px;
    transition: color .15s, background .15s, box-shadow .15s;
}

.tab:hover { color: var(--text); }

.tab--active {
    color: var(--text);
    background: var(--bg-raised);
    box-shadow: var(--shadow);
}

.schemes {
    justify-self: end;
    display: flex;
    gap: 2px;
    padding: 3px;
    border: 1px solid var(--border);
    border-radius: 999px;
}

.scheme {
    appearance: none;
    border: none;
    background: none;
    cursor: pointer;
    display: grid;
    place-items: center;
    width: 28px;
    height: 28px;
    border-radius: 999px;
    color: var(--text-muted);
}

.scheme svg,
.filter svg,
.notice svg {
    width: 16px;
    height: 16px;
    fill: none;
    stroke: currentcolor;
    stroke-width: 1.8;
    stroke-linecap: round;
    stroke-linejoin: round;
}

.scheme:first-child svg { fill: currentcolor; }
.scheme:hover { color: var(--text); }

.scheme[aria-pressed='true'] {
    color: var(--accent);
    background: var(--accent-soft);
}

/* ── Layout ──────────────────────────────────────────── */

.layout {
    max-width: 1180px;
    margin: 0 auto;
    padding: 0 clamp(1rem, 3vw, 2rem) 5rem;
    display: grid;
    grid-template-columns: 240px minmax(0, 1fr);
    gap: 2.5rem;
}

.sidebar {
    position: sticky;
    top: var(--topbar);
    align-self: start;
    max-height: calc(100dvh - var(--topbar));
    overflow-y: auto;
    padding: 1.75rem .25rem 2rem 0;
    display: flex;
    flex-direction: column;
    gap: .6rem;
}

.filter {
    display: flex;
    align-items: center;
    gap: .5rem;
    padding: 0 .6rem;
    height: 36px;
    background: var(--bg-raised);
    border: 1px solid var(--border);
    border-radius: 10px;
    color: var(--text-muted);
    transition: border-color .15s, box-shadow .15s;
}

.filter:focus-within {
    border-color: var(--accent);
    box-shadow: 0 0 0 3px var(--accent-soft);
}

.filter input {
    flex: 1;
    min-width: 0;
    border: none;
    outline: none;
    background: none;
    font: inherit;
    font-size: .85rem;
    color: var(--text);
}

.filter kbd {
    font-family: var(--mono);
    font-size: .7rem;
    padding: 0 .35rem;
    border: 1px solid var(--border-strong);
    border-radius: 5px;
}

.filter-count {
    font-size: .75rem;
    color: var(--text-muted);
    padding: 0 .25rem;
}

.outline ul { list-style: none; }

.outline-group {
    margin: .9rem 0 .25rem;
    padding: 0 .6rem;
    font-size: .68rem;
    font-weight: 700;
    letter-spacing: .1em;
    text-transform: uppercase;
    color: var(--text-muted);
}

.outline a {
    display: block;
    padding: .3rem .6rem;
    border-left: 2px solid var(--border);
    font-size: .82rem;
    color: var(--text-muted);
    text-decoration: none;
    transition: color .15s, border-color .15s;
}

.outline a:hover { color: var(--text); }

.outline a[aria-current] {
    color: var(--accent);
    border-left-color: var(--accent);
    font-weight: 600;
}

.content {
    min-width: 0;
    padding-top: 2.25rem;
    display: flex;
    flex-direction: column;
    gap: 2rem;
}

.intro {
    display: flex;
    flex-direction: column;
    gap: .5rem;
}

.intro h1 {
    font-size: clamp(1.75rem, 3.5vw, 2.4rem);
    font-weight: 800;
    letter-spacing: -.03em;
    line-height: 1.15;
}

.gradient {
    background: linear-gradient(100deg, var(--accent), var(--coral));
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
}

.subtitle { color: var(--text-muted); }

.notice {
    margin-top: .75rem;
    display: flex;
    gap: .65rem;
    padding: .8rem 1rem;
    font-size: .85rem;
    line-height: 1.55;
    color: var(--text-muted);
    background: var(--bg-raised);
    border: 1px solid var(--border);
    border-radius: 12px;
}

.notice svg {
    margin-top: .15rem;
    color: var(--accent);
}

.notice strong { color: var(--text); }

.notice code,
.doc code {
    font-family: var(--mono);
    font-size: .82em;
    color: var(--accent);
    background: var(--accent-soft);
    padding: .08rem .35rem;
    border-radius: 5px;
}

.empty {
    padding: 3rem 1rem;
    text-align: center;
    color: var(--text-muted);
    border: 1px dashed var(--border-strong);
    border-radius: var(--radius);
}

/* ── Cards ───────────────────────────────────────────── */

.sections {
    display: flex;
    flex-direction: column;
    gap: 2.25rem;
}

.group {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.group-title {
    display: flex;
    align-items: center;
    gap: .75rem;
    font-size: .72rem;
    font-weight: 700;
    letter-spacing: .12em;
    text-transform: uppercase;
    color: var(--accent);
}

.group-title::after {
    content: '';
    flex: 1;
    height: 1px;
    background: linear-gradient(90deg, var(--border-strong), transparent);
}

.group-cards {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
}

.card {
    background: var(--bg-raised);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    box-shadow: var(--shadow);
    padding: 1.4rem 1.6rem 1.6rem;
    display: flex;
    flex-direction: column;
    gap: .9rem;
    transition: border-color .2s;
}

.card:hover { border-color: var(--border-strong); }

.card h2 {
    font-family: var(--mono);
    font-size: 1rem;
    font-weight: 650;
    letter-spacing: -.01em;
    display: flex;
    align-items: center;
    gap: .55rem;
}

.card h2::before {
    content: '';
    width: 8px;
    height: 8px;
    border-radius: 2px;
    background: linear-gradient(135deg, var(--accent), var(--coral));
}

.doc {
    font-size: .875rem;
    line-height: 1.65;
    color: var(--text-muted);
}

.example {
    background: var(--bg-example);
    background-image: radial-gradient(var(--border) 1px, transparent 1px);
    background-size: 14px 14px;
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 1.2rem 1.3rem;
    display: flex;
    flex-direction: column;
    gap: .8rem;
}

.field {
    display: flex;
    flex-direction: column;
    gap: .3rem;
}

.field.is-invalid {
    padding-left: .6rem;
    border-left: 2px solid var(--danger);
}

.check-row {
    display: flex;
    align-items: center;
    gap: .5rem;
}

.sub-group {
    display: flex;
    flex-direction: column;
    gap: .5rem;
    margin-left: 1.25rem;
    border: none;
}

.row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: .5rem;
}

.value {
    font-size: .8rem;
    color: var(--text-muted);
}

.value code {
    font-family: var(--mono);
    color: var(--text);
    background: var(--code-bg);
    padding: .1rem .4rem;
    border-radius: 5px;
}

.is-invalid { border-color: var(--danger) !important; }

.output {
    font-family: var(--mono);
    font-size: .8rem;
    color: var(--text);
    background: var(--code-bg);
    border-radius: 10px;
    padding: .75rem 1rem;
    white-space: pre-wrap;
}

.code-block {
    background: #17131a;
    border: 1px solid #2c2530;
    border-radius: 10px;
    overflow: hidden;
}

.code-block__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: .5rem .9rem;
    border-bottom: 1px solid #2c2530;
}

.code-block__label {
    font-size: .7rem;
    font-weight: 600;
    letter-spacing: .04em;
    color: #a99eab;
}

.code-block__lang {
    font-family: var(--mono);
    font-size: .68rem;
    font-weight: 600;
    letter-spacing: .06em;
    text-transform: uppercase;
    color: #e07aa3;
}

.snippet {
    margin: 0;
    padding: .9rem 1.1rem;
    font-family: var(--mono);
    font-size: .78rem;
    line-height: 1.65;
    color: #e4dde6;
    white-space: pre;
    overflow-x: auto;
}

.snippet .punc { color: #8a7f8d; }
.snippet .tag { color: #ff8a80; }
.snippet .attr { color: #e9a6c6; }
.snippet .str { color: #a5d6a7; }

/* ── Small screens: the outline folds into a filter above the cards ── */

@media (width < 900px) {
    .topbar {
        grid-template-columns: 1fr auto;
        height: auto;
        padding-block: .6rem;
        row-gap: .6rem;
    }

    .tabs {
        grid-row: 2;
        grid-column: 1 / -1;
        justify-self: center;
    }

    .layout { grid-template-columns: minmax(0, 1fr); gap: 0; }

    .sidebar {
        position: static;
        max-height: none;
        padding: 1.25rem 0 0;
    }

    .outline { display: none; }
    .content { padding-top: 1.25rem; }
    html { scroll-padding-top: 7rem; }
}

@media (width < 480px) {
    .badge { display: none; }
    .card { padding: 1.1rem 1.1rem 1.25rem; }
}

@media (prefers-reduced-motion: reduce) {
    * { transition: none !important; scroll-behavior: auto !important; }
}
</style>
