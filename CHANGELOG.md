# Changelog

All notable changes to this project will be documented in this file. See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [2.15.0](https://github.com/charpente-ui/vue/compare/v2.14.0...v2.15.0) (2027-01-01)

### Features

* **field:** warn when several controls share the field id ([7f977f5](https://github.com/charpente-ui/vue/commit/7f977f57021cf784c97dbbc36ae1662bec9859bd))

### Bug Fixes

* **components:** render attributes added after mount ([ea1c589](https://github.com/charpente-ui/vue/commit/ea1c5893ff6d282bc56ea8136dd8f65e2911cd5d))
* **field:** drop the error of a disabled or removed control ([2dac540](https://github.com/charpente-ui/vue/commit/2dac540a1d9e7b490677b1ed4f29ffb7cca3b3c8))
* **form:** honour noValidate passed in camelCase ([d5b1693](https://github.com/charpente-ui/vue/commit/d5b1693041aba4c663987094f2efd3943048aec1))
* **group:** accept a null checkbox model and any radio value ([bd99917](https://github.com/charpente-ui/vue/commit/bd99917d1596deba1f5f31632307976a16f43922))
* **group:** keep null out of the type CCheckboxGroup emits ([3f268dd](https://github.com/charpente-ui/vue/commit/3f268dde7a1d45f1316ecf4a01653e6511c82d07))

## [2.14.0](https://github.com/charpente-ui/vue/compare/v2.13.0...v2.14.0) (2026-12-16)

### Features

* **checkbox:** support v-model:indeterminate ([1df3e8d](https://github.com/charpente-ui/vue/commit/1df3e8d7b3be27bbdcf03abd5d2147ceeb76360b))
* **field:** flag an invalid field or group with data-invalid for styling ([a55697b](https://github.com/charpente-ui/vue/commit/a55697b032ed355bc3600f6a7dc67797b90926fe))
* **input:** accept a null model in CInput, CTextarea and CSelect ([3980e76](https://github.com/charpente-ui/vue/commit/3980e76edbbd1be96a6a8777d87a5f266a6579b8))

### Bug Fixes

* **build:** stop publishing the declarations of internal tests ([45b0138](https://github.com/charpente-ui/vue/commit/45b0138773865b689b150f11d7eefd9da7b4ca9d))
* **button:** expose SVG root elements ([fc13ab5](https://github.com/charpente-ui/vue/commit/fc13ab56956325d14acf878d559860770ca1e327))
* **components:** name each component after its export ([30bb8f7](https://github.com/charpente-ui/vue/commit/30bb8f7c43be374ac36273013baf54bac860bce7))
* **core:** avoid crashing when process is undefined ([8061e76](https://github.com/charpente-ui/vue/commit/8061e76503cfdfb44da85d33fbc5a07be8f3fcff))
* **field:** announce a group error once when items have their own field ([2d798ad](https://github.com/charpente-ui/vue/commit/2d798ad7faea09c5ad996727d7b058a669fc3391))
* **field:** expose the validation state read-only ([59eee08](https://github.com/charpente-ui/vue/commit/59eee08be76622d8a33f1cbbdfeac17ffccbfd41))
* **field:** keep the error when a form reset is cancelled ([270317c](https://github.com/charpente-ui/vue/commit/270317c1623bd3c9ce6dfbc30fd1cfe41d260a28))
* **field:** keep the first choice in a rejected select or array checkbox ([287799c](https://github.com/charpente-ui/vue/commit/287799c89a726570cb9169683422530a001248e4))
* **field:** keep the first input typed after a rejection ([8d2548b](https://github.com/charpente-ui/vue/commit/8d2548be9a2897cea67673fca3bb0971aab88023))
* **field:** let a rule on a group item re-sync the group ([7e4b9cd](https://github.com/charpente-ui/vue/commit/7e4b9cd775bba4f5d7b74a2e902511691a1d13eb))
* **field:** reference a shared supporting text id once ([602ff9f](https://github.com/charpente-ui/vue/commit/602ff9f3ca53b8f4735f8388b58dc42a87b4f29d))
* **field:** stay invalid while any flagged control still is ([0d6c7ca](https://github.com/charpente-ui/vue/commit/0d6c7caf2863c900a9051d95317a4ec587a8578c))
* **file:** write a file list the model holds at mount ([8a345f0](https://github.com/charpente-ui/vue/commit/8a345f003c88009e83d7ab2e67ec840310de1124))
* **group:** keep the name off the fieldset ([77add1a](https://github.com/charpente-ui/vue/commit/77add1a3c2a9dbe4b373e291ac8c9389fd1ae9ac))
* **label:** warn whenever a label is associated with no control ([ea776f8](https://github.com/charpente-ui/vue/commit/ea776f813b74a2d6427e049332498bda121d0a3f))
* **select:** keep option keys unique and bind arrays to multiple ([308c8a2](https://github.com/charpente-ui/vue/commit/308c8a271ec493d2eab4a03e4bdfdf188414ede9))
* **supporting-text:** announce validation messages politely ([d45c623](https://github.com/charpente-ui/vue/commit/d45c623e0f44e5586db98c5d51fa89e1c61cf896))

## [2.13.0](https://github.com/charpente-ui/vue/compare/v2.12.1...v2.13.0) (2026-11-20)

### Features

* **group:** add an optional legend prop to radio and checkbox groups ([c2fd938](https://github.com/charpente-ui/vue/commit/c2fd938c99f4647f887585c89e17bbd6f0dd0a40))
* **group:** wire radio and checkbox groups without a surrounding CField ([a5f0920](https://github.com/charpente-ui/vue/commit/a5f0920a8388d33c329b957065904c7ad4ad2f7a))

## [2.12.1](https://github.com/charpente-ui/vue/compare/v2.12.0...v2.12.1) (2026-10-09)

### Bug Fixes

* **docs:** reset the doc theme's paragraph margin and set the value readout apart in demo previews ([7134ea7](https://github.com/charpente-ui/vue/commit/7134ea7893dbe3270902c306eb5862b6ee853b23))

## [2.12.0](https://github.com/charpente-ui/vue/compare/v2.11.0...v2.12.0) (2026-09-23)

### Features

* **file:** write a file list set by the app into the input ([9db8349](https://github.com/charpente-ui/vue/commit/9db83492532bb07f362918817001742c6e3fcc14))
* warn in development about labels and item v-models a group drops ([0b4fac3](https://github.com/charpente-ui/vue/commit/0b4fac34fbf0937c1129cace2f5dd4e4188259a7))

### Bug Fixes

* **field:** clear a rejected field when the app changes its value ([10fb8c7](https://github.com/charpente-ui/vue/commit/10fb8c795d3c781b7dd4a28b0933cc7f4f99a7d0))
* **field:** clear a rejected select when the app changes its value ([41ee6fc](https://github.com/charpente-ui/vue/commit/41ee6fcfb2a4f5cba2d7859fba67a29a6cd53ff9))
* **field:** order aria-describedby by document position ([93a0c8f](https://github.com/charpente-ui/vue/commit/93a0c8f6cc113796a3a124f97b7173ed8e0d093a))

## [2.11.0](https://github.com/charpente-ui/vue/compare/v2.10.1...v2.11.0) (2026-09-16)

### Features

* **engines:** raise minimum Node version to 22 ([13fc573](https://github.com/charpente-ui/vue/commit/13fc573f193cdffbf7d7183332be9feead0d7352))

### Bug Fixes

* **deps:** downgrade conventional-changelog-conventionalcommits to v9 for semantic-release compat ([d947ad6](https://github.com/charpente-ui/vue/commit/d947ad6e7e7ca1adbd4bf7dd052ffe27a4f219ee))
* **deps:** resync package-lock.json for npm 10 compatibility ([9ff2021](https://github.com/charpente-ui/vue/commit/9ff20218853c61b0dbbf43b4492d5d2a5b3433b0))

## [2.10.1](https://github.com/charpente-ui/vue/compare/v2.10.0...v2.10.1) (2026-08-30)

### Bug Fixes

* **select:** key the options by value so a reorder moves the nodes ([884e3c5](https://github.com/charpente-ui/vue/commit/884e3c5c56218de5a256b72fc1689bf724ad79f8))

## [2.10.0](https://github.com/charpente-ui/vue/compare/v2.9.1...v2.10.0) (2026-08-27)

### Features

* **button:** expose the rendered element as el ([982ed4d](https://github.com/charpente-ui/vue/commit/982ed4d1fbce4d16b8eb18318c665149c314f8b6))
* **supporting-text:** let the rendered tag be chosen with as ([6047c4a](https://github.com/charpente-ui/vue/commit/6047c4a98aa3c1866c2eeb65231fd099063040c1))

### Bug Fixes

* **field:** ignore input events from elements without a validity state ([a21e54c](https://github.com/charpente-ui/vue/commit/a21e54c1908c244b93edddef9e6143f5cb778acd))
* **input:** stop the model modifiers from rewriting the field being typed in ([ff45f78](https://github.com/charpente-ui/vue/commit/ff45f7805ddee320e263ab2c1d8b219587e1eaee))

## [2.9.1](https://github.com/charpente-ui/vue/compare/v2.9.0...v2.9.1) (2026-08-21)

### Bug Fixes

* **a11y:** keep the field state when aria-invalid or for is empty ([b172499](https://github.com/charpente-ui/vue/commit/b1724997e1f62426fbc8081790290d1daf3bbad0))
* **form:** stop copying form.elements to find the first invalid control ([2556827](https://github.com/charpente-ui/vue/commit/2556827503ade768c62f500052a0bbb2482b6cbf))

## [2.9.0](https://github.com/charpente-ui/vue/compare/v2.8.1...v2.9.0) (2026-08-11)

### Features

* **components:** expose the native element on every component ([ad1b976](https://github.com/charpente-ui/vue/commit/ad1b976b790376f9804119d6ec9116b0d7893669))
* **form:** emit invalid-submit when validation blocks a submission ([2bcee5d](https://github.com/charpente-ui/vue/commit/2bcee5d61582217e5c8afe3aa26b1c207d4399b1))

### Bug Fixes

* **form:** keep a novalidate passed by the app ([9cf32f6](https://github.com/charpente-ui/vue/commit/9cf32f6d2575971d72ec0ff590a7eec88f4873fe))

## [2.8.1](https://github.com/charpente-ui/vue/compare/v2.8.0...v2.8.1) (2026-08-09)

### Bug Fixes

* **docs:** serve the site from the domain root ([8339417](https://github.com/charpente-ui/vue/commit/8339417ed2d2cb29563366fb85cfbdc2fe2515a1))

## [2.8.0](https://github.com/charpente-ui/vue/compare/v2.7.0...v2.8.0) (2026-08-09)

### Features

* **validation:** add a rule prop for application-level constraints ([4f3187e](https://github.com/charpente-ui/vue/commit/4f3187e09562f8a747d4b4b054447743a8743357))

### Bug Fixes

* **checkbox-group:** stop generating a name for child checkboxes ([1137bfb](https://github.com/charpente-ui/vue/commit/1137bfb891df6a530c7d63369e00ff89d96da57d))
* **docs:** repair the malformed logo SVGs ([b5d4127](https://github.com/charpente-ui/vue/commit/b5d41270e175ebe0252cf9abdf1c9b4d597969cb))
* **groups:** describe radio and checkbox groups on the fieldset ([b537bf4](https://github.com/charpente-ui/vue/commit/b537bf4cffc1fccb8e1108ffa192f45e2edf6c55))

## [2.7.0](https://github.com/charpente-ui/vue/compare/v2.6.0...v2.7.0) (2026-08-05)

### Features

* **select:** add an options prop alongside the default slot ([5dac358](https://github.com/charpente-ui/vue/commit/5dac358a7f236b8cdd82e063ba42751bed8a7d19))

## [2.6.0](https://github.com/charpente-ui/vue/compare/v2.5.0...v2.6.0) (2026-08-04)

### Features

* **field:** expose id and describedBy through the default slot ([c6f0ca5](https://github.com/charpente-ui/vue/commit/c6f0ca585d5c2d6d1e5ff0ed6b9ba38e71c8afde))

## [2.5.0](https://github.com/charpente-ui/vue/compare/v2.4.0...v2.5.0) (2026-07-24)

### Features

* **supporting-text:** announce validation messages to screen readers ([164995a](https://github.com/charpente-ui/vue/commit/164995ab8c0d574a5d0894f996236d6fc4ef64a1))

### Bug Fixes

* **field:** clear the invalid state when the form is reset ([e69c7ae](https://github.com/charpente-ui/vue/commit/e69c7aef048efd9a428b5948b73e4da5a522cf0a))
* **field:** reference every supporting text in aria-describedby ([2380b70](https://github.com/charpente-ui/vue/commit/2380b70b868dc82d0ad7fc3415c0d90dc7fb0df1))
* **form:** honour formnovalidate on the submitter ([1201611](https://github.com/charpente-ui/vue/commit/1201611d3c743efa5f7d3d9bd0e5925dcc42cce4))

## [2.4.0](https://github.com/charpente-ui/vue/compare/v2.3.0...v2.4.0) (2026-07-23)

### Features

* **ids:** namespace auto-generated ids/names with a cui- prefix ([1d9b465](https://github.com/charpente-ui/vue/commit/1d9b46543af95b110e5807866d3d7e6718806550))

## [2.3.0](https://github.com/charpente-ui/vue/compare/v2.2.1...v2.3.0) (2026-07-22)

### Features

* **field:** expose invalid/message via template ref for CField's own wrapper ([a8dbad5](https://github.com/charpente-ui/vue/commit/a8dbad51525be9fbe4be8a2d6ba0bc417a29bc30))

## [2.2.1](https://github.com/charpente-ui/vue/compare/v2.2.0...v2.2.1) (2026-07-22)

### Bug Fixes

* **build:** emit valid .d.ts declarations for the package entry ([c123657](https://github.com/charpente-ui/vue/commit/c1236577e76e2016b72d2e96c155111f75d0f86f))

## [2.2.0](https://github.com/charpente-ui/vue/compare/v2.1.2...v2.2.0) (2026-07-22)

### Features

* **field:** expose invalid and message via BaseField default scoped slot ([dd7a433](https://github.com/charpente-ui/vue/commit/dd7a4333f1a7d04aa2efce002729e6866b987da2))

## [2.1.2](https://github.com/charpente-ui/vue/compare/v2.1.1...v2.1.2) (2026-07-22)

### Bug Fixes

* **supporting-text:** keep aria-describedby wired when a sibling supporting text unmounts ([541d692](https://github.com/charpente-ui/vue/commit/541d6921443d3933b678e2eb75b1749c378aec50))

## [2.1.1](https://github.com/charpente-ui/vue/compare/v2.1.0...v2.1.1) (2026-07-22)

### Bug Fixes

* **build:** strip virtual module query string from chunk output filenames ([683c99f](https://github.com/charpente-ui/vue/commit/683c99fdc1628dbde7c6aa888fe035b5edfd7352))

## [2.1.0](https://github.com/charpente-ui/vue/compare/v2.0.0...v2.1.0) (2026-07-21)

### Features

* add CSupportingText wired to fields via aria-describedby ([72ba14d](https://github.com/charpente-ui/vue/commit/72ba14da4ec7ca69ff289eadfff468420e3c43e9))
* add opt-in native form validation ([3bfeccc](https://github.com/charpente-ui/vue/commit/3bfeccc96b6f33f91e2ab9404abd4e43e2441ed5))
* **field:** let an explicit id on CField drive the label/input pairing ([cbc0fe4](https://github.com/charpente-ui/vue/commit/cbc0fe418e958cc0d35970a88235f0a8c544b274))

## [2.0.0](https://github.com/charpente-ui/vue/compare/v1.6.0...v2.0.0) (2026-07-21)

### ⚠ BREAKING CHANGES

* **button:** CButton now renders type="button" by default instead
of the native type="submit"; pass type="submit" explicitly for submit
buttons.
* **build:** the UMD bundle and CJS entry are removed; the package is now ESM-only.

### Features

* add CField component to auto-link labels and inputs ([5c25217](https://github.com/charpente-ui/vue/commit/5c25217fc68028783217866f8dd7c55f13594f4d))
* **build:** ship ESM-only output with per-component modules ([323c48c](https://github.com/charpente-ui/vue/commit/323c48ca51d4bde49d80eadbbcb8f9ebb4c6ce6f))
* **button:** default native buttons to type="button" ([2c47e0f](https://github.com/charpente-ui/vue/commit/2c47e0f763e8a4e66cb169155550965af0489a96))
* support v-model modifiers on CInput and CTextarea ([6acbf87](https://github.com/charpente-ui/vue/commit/6acbf8779a41f4a07e8a44621841b3ceb162a647))

## [1.6.0](https://github.com/charpente-ui/vue/compare/v1.5.0...v1.6.0) (2026-05-24)

### Features

* add sideEffects false for tree-shaking support ([99a9d1f](https://github.com/charpente-ui/vue/commit/99a9d1fcc0556c20a6b25c7592bc6744ad086954))

### Bug Fixes

* exclude test declaration files from build output ([da8f265](https://github.com/charpente-ui/vue/commit/da8f265b01025d99b7294dc9a709ac76f8b15945))
* remove misleading "CSS" from package description ([3e2931b](https://github.com/charpente-ui/vue/commit/3e2931b20ee0a97d55ae5d0a9fbb254dfda9b485))
* require Vue >=3.5 as peer dependency ([2f6d46d](https://github.com/charpente-ui/vue/commit/2f6d46d22f765542a421f5f8e71555dd05ec03a1))

## [1.5.0](https://github.com/charpente-ui/vue/compare/v1.4.1...v1.5.0) (2026-05-05)

### Features

* lower engines.node requirement from >=24 to >=20 ([25f695b](https://github.com/charpente-ui/vue/commit/25f695bc380370a9ce31db1e3821fad4c3baf083))

## [1.4.1](https://github.com/charpente-ui/vue/compare/v1.4.0...v1.4.1) (2026-04-29)

### Bug Fixes

* **BaseCheckbox,BaseRadio:** widen value prop and model types to unknown ([a8a8292](https://github.com/charpente-ui/vue/commit/a8a8292d79c7423aa228c24cf5d14cdc5ee8ca48))
* **BaseCheckbox:** use watchPostEffect for post-DOM-flush indeterminate sync ([9d6224f](https://github.com/charpente-ui/vue/commit/9d6224f96cc7eadb7e258b88c7507a9b8126fcf0))
* **BaseTextarea:** accept string | number model like BaseInput ([2f68c4d](https://github.com/charpente-ui/vue/commit/2f68c4d8f3c19ca20bd780a1ce85f8deabed37d7))

## [1.4.0](https://github.com/charpente-ui/vue/compare/v1.3.1...v1.4.0) (2026-04-26)

### Dependencies

* **deps:** upgrade vite to v8 ([ff5cc98](https://github.com/charpente-ui/vue/commit/ff5cc98ebc6f55a2f38f71a834f29a95eae9f35e))

## [1.3.1](https://github.com/charpente-ui/vue/compare/v1.3.0...v1.3.1) (2026-04-26)

### Bug Fixes

* **lint:** fix attribute order and style errors across components and tests ([c997e5f](https://github.com/charpente-ui/vue/commit/c997e5f45b0a7c727bd21f6b93c25deb7044b835))

## [1.3.0](https://github.com/charpente-ui/vue/compare/v1.2.2...v1.3.0) (2026-04-26)

### Features

* **checkbox-group:** add CCheckboxGroup with shared v-model and name ([801e260](https://github.com/charpente-ui/vue/commit/801e2601271258bbd79774aa086c0e64ddfef395))
* **radio-group:** add CRadioGroup with shared v-model and name ([dac295d](https://github.com/charpente-ui/vue/commit/dac295d52e1153f719b215ad3af511a3a7bfd737))

### Bug Fixes

* **components:** improve type precision and reactive patterns ([beb32c9](https://github.com/charpente-ui/vue/commit/beb32c9b044e5379be44f7c9b10e0954f5c97ff3))

## [1.2.2](https://github.com/charpente-ui/vue/compare/v1.2.1...v1.2.2) (2026-04-19)

### Bug Fixes

* **tests:** replace let with const for wrapper declarations ([3055972](https://github.com/charpente-ui/vue/commit/3055972fdca52e26de35498f4fa036618f79b838))

## [1.2.1](https://github.com/charpente-ui/vue/compare/v1.2.0...v1.2.1) (2026-04-03)

### Bug Fixes

* **types:** resolve TypeScript build errors in BaseButton and BaseSelect tests ([259ddae](https://github.com/charpente-ui/vue/commit/259ddae763fed9a7fba0a92f15343143bda75f9c))

## [1.2.0](https://github.com/charpente-ui/vue/compare/v1.1.2...v1.2.0) (2026-03-09)

### Features

* **checkbox:** add indeterminate state support ([1e404a9](https://github.com/charpente-ui/vue/commit/1e404a9696abeae5004055b7fc51d5bb3232fc9e))
* **file:** add headless component ([2e5a464](https://github.com/charpente-ui/vue/commit/2e5a4647c75c2644312b8636f0812cf4517f258a))
* **select:** add multiple selection support ([87a717d](https://github.com/charpente-ui/vue/commit/87a717dc8a8888f6e15ddf85961271dc46f8dbca))

## [1.1.2](https://github.com/charpente-ui/vue/compare/v1.1.1...v1.1.2) (2026-03-08)

### Bug Fixes

* **checkbox, radio:** align types ([121c2d0](https://github.com/charpente-ui/vue/commit/121c2d0c13f8930abfb070b2d85806149a9682f3))
* **components:** call useId() at setup level instead of inside computed ([9507f99](https://github.com/charpente-ui/vue/commit/9507f99c1a39a29365f819ec5bef80d37f62fa94))
* **components:** improve prop and model typings ([d62b668](https://github.com/charpente-ui/vue/commit/d62b668010be4d74878d6f6be8889fcb5be0b98f))

## [1.1.1](https://github.com/charpente-ui/vue/compare/v1.1.0...v1.1.1) (2026-03-01)

### Bug Fixes

* **form:** missing export ([16cf8a0](https://github.com/charpente-ui/vue/commit/16cf8a09de4fc3e9ed26b152f452365f6df114c3))

## [1.1.0](https://github.com/charpente-ui/vue/compare/v1.0.0...v1.1.0) (2026-03-01)

### Features

* **form:** add headless component ([40774cf](https://github.com/charpente-ui/vue/commit/40774cf42d786853a942878a0ed1e994a2f36f3c))

## 1.0.0 (2026-03-01)

### Features

* **button:** add component ([52f660a](https://github.com/charpente-ui/vue/commit/52f660a7b8d24f47aaeccdcaea0f42c08dd7a59e))
* **checkbox, radio:** use `defineModel` ([f0891f7](https://github.com/charpente-ui/vue/commit/f0891f7ab1a14bc512ffeb5da8d9eb3928f5ac60))
* **checkbox:** add headless component ([120503b](https://github.com/charpente-ui/vue/commit/120503b3527077dd7e173e75aecfff86cbc26afc))
* **input:** add component ([98cde2f](https://github.com/charpente-ui/vue/commit/98cde2f0d8f12918ba0f2a9eddab9517786f6e47))
* **label:** add `for` in props ([2a2ce38](https://github.com/charpente-ui/vue/commit/2a2ce387ca5bf5db005df541e87380b172b6036c))
* **label:** add component ([8f56d3b](https://github.com/charpente-ui/vue/commit/8f56d3bb6586d5fc2780eb8134a6b2a29ad63b6d))
* **radio:** add headless component ([af06ce1](https://github.com/charpente-ui/vue/commit/af06ce1d41c7e37ea2b698bdfe4aeddc9ebac434))
* **select:** add headless component ([95b5a2f](https://github.com/charpente-ui/vue/commit/95b5a2f51c3949df5b95c15b025fa6a6dbb6df4c))
* **textarea:** add component ([7d3afed](https://github.com/charpente-ui/vue/commit/7d3afeda6570a375a7aa2328d8ba3955db01c722))

### Bug Fixes

* **checkbox, radio, select:** replace the `any` type ([f04f571](https://github.com/charpente-ui/vue/commit/f04f571799b8171b2947d4b3885bbb6bf1ca4f9c))
* **checkbox, radio:** missing html self closing ([95f7a5e](https://github.com/charpente-ui/vue/commit/95f7a5e58832fab2a2180c3757e4dc81b677571f))
* **label:** missing identifier ([81f5ad2](https://github.com/charpente-ui/vue/commit/81f5ad24a6b2194298c16d4e9a1d68e7284e29fd))

## [1.0.0-beta.4](https://github.com/charpente-ui/vue/compare/v1.0.0-beta.3...v1.0.0-beta.4) (2026-02-27)

### Bug Fixes

* **label:** missing identifier ([81f5ad2](https://github.com/charpente-ui/vue/commit/81f5ad24a6b2194298c16d4e9a1d68e7284e29fd))

## [1.0.0-beta.3](https://github.com/charpente-ui/vue/compare/v1.0.0-beta.2...v1.0.0-beta.3) (2026-02-27)

### Features

* **checkbox, radio:** use `defineModel` ([f0891f7](https://github.com/charpente-ui/vue/commit/f0891f7ab1a14bc512ffeb5da8d9eb3928f5ac60))
* **label:** add `for` in props ([2a2ce38](https://github.com/charpente-ui/vue/commit/2a2ce387ca5bf5db005df541e87380b172b6036c))
* **radio:** add headless component ([af06ce1](https://github.com/charpente-ui/vue/commit/af06ce1d41c7e37ea2b698bdfe4aeddc9ebac434))
* **select:** add headless component ([95b5a2f](https://github.com/charpente-ui/vue/commit/95b5a2f51c3949df5b95c15b025fa6a6dbb6df4c))

## [1.0.0-beta.2](https://github.com/charpente-ui/vue/compare/v1.0.0-beta.1...v1.0.0-beta.2) (2026-02-26)

### Features

* **checkbox:** add headless component ([120503b](https://github.com/charpente-ui/vue/commit/120503b3527077dd7e173e75aecfff86cbc26afc))

## 1.0.0-beta.1 (2026-02-26)

### Features

* **button:** add component ([52f660a](https://github.com/charpente-ui/core/commit/52f660a7b8d24f47aaeccdcaea0f42c08dd7a59e))
* **input:** add component ([98cde2f](https://github.com/charpente-ui/core/commit/98cde2f0d8f12918ba0f2a9eddab9517786f6e47))
* **label:** add component ([8f56d3b](https://github.com/charpente-ui/core/commit/8f56d3bb6586d5fc2780eb8134a6b2a29ad63b6d))
* **textarea:** add component ([7d3afed](https://github.com/charpente-ui/core/commit/7d3afeda6570a375a7aa2328d8ba3955db01c722))
