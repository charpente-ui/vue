<template>
    <!--
        A bento of the components, as a reader would style them: a field with its
        linked hint, a switch and checkboxes, a radio group, an open select, and
        an invalid field with the browser's own message next to the submit
        button. Every colour comes from the theme, so it follows the dark mode.
    -->
    <svg class="hero-illustration"
         viewBox="0 0 440 440"
         fill="none"
         aria-hidden="true"
         focusable="false">
        <defs>
            <linearGradient id="hero-brand" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="var(--vp-c-brand-1)"/>
                <stop offset="1" stop-color="var(--cui-coral, var(--vp-c-brand-1))"/>
            </linearGradient>
            <linearGradient id="hero-brand-h" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stop-color="var(--vp-c-brand-1)"/>
                <stop offset="1" stop-color="var(--cui-coral, var(--vp-c-brand-1))"/>
            </linearGradient>
            <filter id="hero-blur" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="30"/>
            </filter>
            <filter id="hero-shadow" x="-20%" y="-20%" width="140%" height="160%">
                <feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#000" flood-opacity="0.08"/>
            </filter>
        </defs>

        <!-- Colour behind the glass -->
        <g filter="url(#hero-blur)" opacity="0.3">
            <circle cx="150" cy="140" r="90" fill="var(--vp-c-brand-1)"/>
            <circle cx="320" cy="320" r="90" fill="var(--cui-coral, var(--vp-c-brand-1))"/>
        </g>

        <g font-family="var(--vp-font-family-base, sans-serif)">
            <!-- Field: label, input, hint linked through aria-describedby -->
            <rect class="card" x="20" y="20" width="262" height="150" rx="18"/>
            <text x="42" y="54" font-size="12" font-weight="600" fill="var(--vp-c-text-1)">Email</text>
            <rect x="38" y="62" width="226" height="48" rx="13"
                  stroke="var(--vp-c-brand-1)" stroke-opacity="0.18" stroke-width="4"/>
            <rect x="42" y="66" width="218" height="40" rx="10"
                  fill="var(--vp-c-bg)" stroke="url(#hero-brand-h)" stroke-width="2"/>
            <text x="56" y="91" font-size="13" fill="var(--vp-c-text-2)">hello@world.com</text>
            <line class="caret" x1="161" y1="78" x2="161" y2="95" stroke="var(--vp-c-brand-1)" stroke-width="2"/>
            <text x="42" y="132" font-size="11" fill="var(--vp-c-text-3)">We never share your email.</text>
            <rect x="42" y="142" width="104" height="18" rx="9" fill="var(--vp-c-brand-1)" fill-opacity="0.1"/>
            <text x="50" y="155"
                  font-family="var(--vp-font-family-mono, monospace)"
                  font-size="9.5"
                  fill="var(--vp-c-brand-1)">aria-describedby</text>

            <!-- Switch and checkboxes -->
            <rect class="card" x="292" y="20" width="128" height="150" rx="18"/>
            <rect x="314" y="44" width="52" height="28" rx="14" fill="var(--vp-c-text-3)" fill-opacity="0.45"/>
            <rect class="track" x="314" y="44" width="52" height="28" rx="14" fill="url(#hero-brand-h)"/>
            <circle class="knob" cx="352" cy="58" r="10" fill="#fff"/>
            <text x="314" y="96" font-size="11" fill="var(--vp-c-text-2)">Notifications</text>
            <rect x="314" y="114" width="20" height="20" rx="6" fill="url(#hero-brand)"/>
            <polyline points="319 124 322.5 128 329 120"
                      stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <text x="342" y="129" font-size="11" fill="var(--vp-c-text-2)">Remember</text>
            <rect x="314.75" y="142.75" width="18.5" height="18.5" rx="5.5"
                  stroke="var(--vp-c-text-3)" stroke-width="1.5"/>
            <text x="342" y="157" font-size="11" fill="var(--vp-c-text-2)">Newsletter</text>

            <!-- Radio group -->
            <rect class="card" x="20" y="180" width="190" height="130" rx="18"/>
            <text x="42" y="210" font-size="12" font-weight="600" fill="var(--vp-c-text-1)">Plan</text>
            <circle cx="52" cy="234" r="8" stroke="url(#hero-brand)" stroke-width="2"/>
            <circle cx="52" cy="234" r="4" fill="url(#hero-brand)"/>
            <text x="68" y="238" font-size="12" fill="var(--vp-c-text-1)">Starter</text>
            <circle cx="52" cy="260" r="8" stroke="var(--vp-c-text-3)" stroke-width="1.5"/>
            <text x="68" y="264" font-size="12" fill="var(--vp-c-text-2)">Pro</text>
            <circle cx="52" cy="286" r="8" stroke="var(--vp-c-text-3)" stroke-width="1.5"/>
            <text x="68" y="290" font-size="12" fill="var(--vp-c-text-2)">Team</text>

            <!-- Open select -->
            <rect class="card" x="220" y="180" width="200" height="130" rx="18"/>
            <rect x="240" y="200" width="160" height="34" rx="10" fill="var(--vp-c-bg)" stroke="var(--vp-c-divider)"/>
            <text x="254" y="222" font-size="12" fill="var(--vp-c-text-1)">France</text>
            <polyline points="378 214 383 219 388 214" stroke="var(--vp-c-text-2)" stroke-width="1.5"/>
            <rect x="240" y="240" width="160" height="58" rx="10" fill="var(--vp-c-bg)" stroke="var(--vp-c-divider)"/>
            <rect x="246" y="246" width="148" height="22" rx="6" fill="var(--vp-c-brand-1)" fill-opacity="0.12"/>
            <text x="256" y="261" font-size="11.5" font-weight="600" fill="var(--vp-c-brand-1)">France</text>
            <text x="256" y="287" font-size="11.5" fill="var(--vp-c-text-2)">Germany</text>

            <!-- Native validation and submit -->
            <rect class="card" x="20" y="320" width="400" height="100" rx="18"/>
            <rect x="42" y="344" width="200" height="34" rx="10"
                  fill="var(--vp-c-bg)" stroke="var(--vp-c-danger-1)" stroke-width="1.5"/>
            <text x="56" y="366" font-size="12" fill="var(--vp-c-text-2)">hello@</text>
            <text x="42" y="400" font-size="11" fill="var(--vp-c-danger-1)">⚠ Please include an “@” and a domain.</text>
            <rect x="262" y="344" width="136" height="40" rx="20" fill="url(#hero-brand-h)"/>
            <text x="330" y="369" font-size="13" font-weight="600" fill="#fff" text-anchor="middle">Subscribe</text>
        </g>
    </svg>
</template>

<style scoped>
.hero-illustration {
    display: block;
    width: 100%;
    max-width: 440px;
    height: auto;
    overflow: visible;
}

/* Glass cards: the page shows through, the divider draws the edge. */
.card {
    fill: var(--vp-c-bg);
    fill-opacity: .78;
    stroke: var(--vp-c-divider);
    filter: url(#hero-shadow);
}

.caret {
    animation: blink 1.1s steps(1) infinite;
}

/* The switch flips off and back on now and then. */
.knob {
    animation: toggle 6s ease-in-out infinite;
}

.track {
    animation: track 6s ease-in-out infinite;
}

@keyframes track {
    0%, 70%, 100% {
        opacity: 1;
    }

    78%, 92% {
        opacity: 0;
    }
}

@keyframes blink {
    50% {
        opacity: 0;
    }
}

@keyframes toggle {
    0%, 70%, 100% {
        transform: translateX(0);
    }

    78%, 92% {
        transform: translateX(-24px);
    }
}

@media (prefers-reduced-motion: reduce) {
    .caret,
    .knob,
    .track {
        animation: none;
    }
}
</style>
