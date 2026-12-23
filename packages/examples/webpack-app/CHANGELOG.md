# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/ovhcloud-design-system-what-s-new-changelog--docs)


# [20.1.0](https://ovh.github.io/design-system/v20.1.0/guides/changelog) (2026-12-23)
[compare](https://github.com/ovh/design-system/compare/v20.0.0...v20.1.0)

**Note:** Version bump only for package webpack-app





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/ovhcloud-design-system-what-s-new-changelog--docs)


# [20.0.0](https://ovh.github.io/design-system/v20.0.0/guides/changelog) (2026-11-12)
[compare](/compare/v20.0.0-alpha.0...v20.0.0)

**Note:** Version bump only for package webpack-app







[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/ovhcloud-design-system-what-s-new-changelog--docs)


# [20.0.0-alpha.0](https://ovh.github.io/design-system/v20.0.0-alpha.0/guides/changelog) (2026-11-05)
[compare](https://github.com/ovh/design-system/compare/v19.7.3...v20.0.0-alpha.0)

### Features

* **button:** replace the variant prop with emphasis ([aac761b](https://github.com/ovh/design-system/commit/aac761b7453609a944e77c52d8c09ffafa71ffaa))
* **core:** bump minor dependencies ([c1018d6](https://github.com/ovh/design-system/commit/c1018d62d72f06faa1e30aaed5d940bd938ec4d8))
* **themes:** replace the token surface with a semantic layer ([e81f8b8](https://github.com/ovh/design-system/commit/e81f8b827710c857c54205b659c514edacdbcd97)), closes [#1146](https://github.com/ovh/design-system/issues/1146)


### BREAKING CHANGES

* **button:** the Button variant prop is removed with BUTTON_VARIANT, BUTTON_VARIANTS and ButtonVariant: use emphasis (default -> high, outline -> medium, ghost -> low). A Button without emphasis now renders as medium (the v19 outline): set emphasis to high to keep the filled rendering.
* **themes:** the --ods-theme-*, --ods-color-* and 13 remaining legacy
tokens are removed without alias, read the --ods-semantic-* role that
replaces each one (BC-01 to BC-03). The palette is rebuilt on the rungs 50 to
900 (BC-04), 161 SCSS variables of src/default/_variables.scss are removed,
the breakpoints included, which @ovhcloud/ods-react/style still exports
(BC-05), and ./default/tokens holds only the new names (BC-06).
* **themes:** @ovhcloud/ods-themes/default/css ships the Aluminium look,
import @ovhcloud/ods-themes/blue-jeans/css right after it to keep the
OVHcloud look (BC-07). A 19.x custom theme no longer applies: a v20 theme
re-declares the --ods-palette-brand-* and --ods-palette-accent-* ramps
(BC-20).
* **themes:** component tokens now read the semantic layer, and 25 of them
are removed or renamed, so an override of one is silently ignored (BC-08):
among them --ods-button-border-radius-width becomes --ods-button-border-width
(BC-18), and --ods-code-primary-color, --ods-code-secondary-color and
--ods-code-trigger-background-color become --ods-code-text-color,
--ods-code-background-color and --ods-code-trigger-color (BC-17). Six
variables of @ovhcloud/ods-react/style now hold a var() string and fail in
Sass arithmetic, and 11 of its exports are removed (BC-12, BC-16, BC-18).
* **themes:** the default rendering changes: Card defaults to neutral
(BC-09), Button has a 4px radius at every size (BC-10), Accordion takes the
whole container radius (BC-11), a disabled component is dimmed with an opacity
instead of being repainted grey (BC-12), form fields paint their own
background (BC-14), a modal always stacks above a drawer (BC-15), and Card,
Tile, Accordion, Badge, Tabs, the multiple Combobox tags and the transitions
render differently (BC-19).



[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


# [19.7.3](https://ovh.github.io/design-system/v19.7.3/?path=/docs/design-system-changelog--page) (2026-06-16)
[compare](https://github.com/ovh/design-system/compare/v19.7.0...v19.7.3)

**Note:** Version bump only for package webpack-app





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


# [19.7.2](https://ovh.github.io/design-system/v19.7.2/?path=/docs/design-system-changelog--page) (2026-06-11)
[compare](https://github.com/ovh/design-system/compare/v19.7.0...v19.7.2)

**Note:** Version bump only for package webpack-app





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


# [19.7.1](https://ovh.github.io/design-system/v19.7.1/?path=/docs/design-system-changelog--page) (2026-05-05)
[compare](https://github.com/ovh/design-system/compare/v19.7.0...v19.7.1)

**Note:** Version bump only for package webpack-app





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


# [19.7.0](https://ovh.github.io/design-system/v19.7.0/?path=/docs/design-system-changelog--page) (2026-04-28)
[compare](https://github.com/ovh/design-system/compare/v19.7.0-alpha.0...v19.7.0)

**Note:** Version bump only for package webpack-app





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


# [19.7.0-alpha.0](https://ovh.github.io/design-system/v19.7.0-alpha.0/?path=/docs/design-system-changelog--page) (2026-03-30)
[compare](https://github.com/ovh/design-system/compare/v19.6.1...v19.7.0-alpha.0)

**Note:** Version bump only for package webpack-app





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


# [19.6.1](https://ovh.github.io/design-system/v19.6.1/?path=/docs/design-system-changelog--page) (2026-03-04)
[compare](https://github.com/ovh/design-system/compare/v19.6.0...v19.6.1)

**Note:** Version bump only for package webpack-app





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


# [19.6.0](https://ovh.github.io/design-system/v19.6.0/?path=/docs/design-system-changelog--page) (2026-02-27)
[compare](https://github.com/ovh/design-system/compare/v19.5.0...v19.6.0)

**Note:** Version bump only for package webpack-app





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


# [19.5.0](https://ovh.github.io/design-system/v19.5.0/?path=/docs/design-system-changelog--page) (2026-01-30)
[compare](https://github.com/ovh/design-system/compare/v19.4.1...v19.5.0)

**Note:** Version bump only for package webpack-app





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


# [19.4.1](https://ovh.github.io/design-system/v19.4.1/?path=/docs/design-system-changelog--page) (2026-01-14)
[compare](https://github.com/ovh/design-system/compare/v19.4.0...v19.4.1)

**Note:** Version bump only for package webpack-app





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


# [19.4.0](https://ovh.github.io/design-system/v19.4.0/?path=/docs/design-system-changelog--page) (2025-12-31)
[compare](https://github.com/ovh/design-system/compare/v19.3.0...v19.4.0)

**Note:** Version bump only for package webpack-app





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


# [19.3.0](https://ovh.github.io/design-system/v19.3.0/?path=/docs/design-system-changelog--page) (2025-11-26)
[compare](https://github.com/ovh/design-system/compare/v19.2.1...v19.3.0)

**Note:** Version bump only for package webpack-app





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


# [19.2.1](https://ovh.github.io/design-system/v19.2.1/?path=/docs/design-system-changelog--page) (2025-10-15)
[compare](https://github.com/ovh/design-system/compare/v19.2.0...v19.2.1)

**Note:** Version bump only for package webpack-app







[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


# [19.2.0](https://ovh.github.io/design-system/v19.2.0/?path=/docs/design-system-changelog--page) (2025-10-09)
[compare](https://github.com/ovh/design-system/compare/v19.1.0...v19.2.0)

### Features

* **theme:** expose variable font file & normalizer ([10c56cf](https://github.com/ovh/design-system/commit/10c56cfa2da49e473dd78b967513ba7fbe7b7d26))



[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


# [19.1.0](https://ovh.github.io/design-system/v19.1.0/?path=/docs/design-system-changelog--page) (2025-08-08)
[compare](https://github.com/ovh/design-system/compare/v19.0.1...v19.1.0)

**Note:** Version bump only for package webpack-app





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


# [19.0.1](https://ovh.github.io/design-system/v19.0.1/?path=/docs/design-system-changelog--page) (2025-06-30)
[compare](https://github.com/ovh/design-system/compare/v19.0.0...v19.0.1)

**Note:** Version bump only for package webpack-app







[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


# [19.0.0](https://ovh.github.io/design-system/v19.0.0/?path=/docs/design-system-changelog--page) (2025-06-30)
[compare](https://github.com/ovh/design-system/compare/v18.6.3...v19.0.0)

### Bug Fixes

* **lib:** update build to work with React v19 & add vite example app ([0e29ef7](https://github.com/ovh/design-system/commit/0e29ef7c0e23ebabc9e4967f6509dc123330844e))
* **select:** add missing name & hidden field && add to example app ([706065a](https://github.com/ovh/design-system/commit/706065a08ca93c51ee19493f2630b5e95382ec12))


### Features

* **checkbox:** add checkbox group ([54f8013](https://github.com/ovh/design-system/commit/54f80137378b76807ccf64cfac5dae6022a17814))
* **combobox:** implement multiple ([bcb72b3](https://github.com/ovh/design-system/commit/bcb72b360532b7cefa7253aab4d80cac266e4240))
* **datepicker:** implement component ([c6297d1](https://github.com/ovh/design-system/commit/c6297d12deb426d14582cc8224fad06b452fd1bc))
* **doc:** add form guide ([1a380cc](https://github.com/ovh/design-system/commit/1a380cc8b88a32723332219362d3d458225a6210))
* **input:** implement component ([5a8b47c](https://github.com/ovh/design-system/commit/5a8b47c25fcecae8fa8d692fa02f962924bc2c3f))
* **password:** implement component ([ee13e1a](https://github.com/ovh/design-system/commit/ee13e1a4b67b544b8ede471825639da55053f9f0))
* **phone-number:** implement component ([85fec75](https://github.com/ovh/design-system/commit/85fec759e58c8fc8f4898bc66c87f48a4a88dc9f))
* **quantity:** implement component ([65922c3](https://github.com/ovh/design-system/commit/65922c30f017be880c5cb6eedf3695ec69bb2bf1))
* **radio:** implement component ([2986ce3](https://github.com/ovh/design-system/commit/2986ce3f7094481b002f38bacb671bcc1e6ba155))
* **range:** implement component ([d2e87e5](https://github.com/ovh/design-system/commit/d2e87e53db126dd7435f162492173c1b97162f20))
* **timepicker:** implement component ([7687b4f](https://github.com/ovh/design-system/commit/7687b4feb8a7d3be3e28e7202974cf43606da5f4))



[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


# [18.5.3](https://ovh.github.io/design-system/v18.5.3/?path=/docs/design-system-changelog--page) (2025-02-18)
[compare](https://github.com/ovh/design-system/compare/v18.5.2...v18.5.3)

**Note:** Version bump only for package react-webpack





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


# [18.5.2](https://ovh.github.io/design-system/v18.5.2/?path=/docs/design-system-changelog--page) (2025-02-18)
[compare](https://github.com/ovh/design-system/compare/v18.5.1...v18.5.2)

**Note:** Version bump only for package react-webpack







[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


# [18.5.1](https://ovh.github.io/design-system/v18.5.1/?path=/docs/design-system-changelog--page) (2025-02-04)
[compare](https://github.com/ovh/design-system/compare/v18.5.0...v18.5.1)

### Bug Fixes

* **accordion:** clickable element inside accordion ([0027cc4](https://github.com/ovh/design-system/commit/0027cc44d9ece67ca80ab0e800fae7bf78cc173f))
* **timepicker:** typo oOdsTimezonesPreset ([5e10b64](https://github.com/ovh/design-system/commit/5e10b64df69c281a79b2960c8469f63064cdf50e))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


# [18.5.0](https://ovh.github.io/design-system/v18.5.0/?path=/docs/design-system-changelog--page) (2025-01-20)
[compare](https://github.com/ovh/design-system/compare/v18.4.1...v18.5.0)

### Features

* **doc:** add more info on accordion is-open state ([75c56f5](https://github.com/ovh/design-system/commit/75c56f593452ddc338204e0188a850cb3f954280))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


# [18.4.1](https://ovh.github.io/design-system/v18.4.1/?path=/docs/design-system-changelog--page) (2024-12-10)
[compare](https://github.com/ovh/design-system/compare/v18.4.0...v18.4.1)

### Features

* **toggle:** add toggle method + more form example & doc ([4436bda](https://github.com/ovh/design-system/commit/4436bda9e5f1ab8ef98a56bfd7927a1893ed73cd))



[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


# [18.4.0](https://ovh.github.io/design-system/v18.4.0/?path=/docs/design-system-changelog--page) (2024-12-05)
[compare](https://github.com/ovh/design-system/compare/v18.4.0-alpha.1...v18.4.0)

**Note:** Version bump only for package react-webpack





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


# [18.4.0-alpha.1](https://ovh.github.io/design-system/v18.4.0-alpha.1/?path=/docs/design-system-changelog--page) (2024-12-03)
[compare](https://github.com/ovh/design-system/compare/v18.4.0-alpha.0...v18.4.0-alpha.1)

**Note:** Version bump only for package react-webpack







[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


# [18.4.0-alpha.0](https://ovh.github.io/design-system/v18.4.0-alpha.0/?path=/docs/design-system-changelog--page) (2024-11-29)
[compare](https://github.com/ovh/design-system/compare/v18.3.1...v18.4.0-alpha.0)

### Bug Fixes

* **formElements:** normalize comments & methods ([f3824aa](https://github.com/ovh/design-system/commit/f3824aa2260a9e07c798047ae333e8968e6124c4))
* **input:** set numeric value on input change if type is number ([95830b1](https://github.com/ovh/design-system/commit/95830b1dd7c6970bdf3062517d62469a652ec264))
* form element variable name ([fc482a7](https://github.com/ovh/design-system/commit/fc482a7d065072dbc4544ddc7f6f3f6ae1949683))
* form element variable name ([0035c51](https://github.com/ovh/design-system/commit/0035c510f6a01ddcbbe58b19f82b4181bb98050e))


### Features

* **checkbox:** update validity state on isRequired change ([f787a42](https://github.com/ovh/design-system/commit/f787a428f01ed320f774298f9264d971bff28a40))
* **doc:** add guide about form ([03d24b8](https://github.com/ovh/design-system/commit/03d24b8ac4a97445d7bdaabaa12d180e21afad2d))
* **examples:** add react-hook-form example & update formik example ([570a4ac](https://github.com/ovh/design-system/commit/570a4acc5a7dce6f1af0fae1804a3d21a18a8df3))
* **input:** add search type ([8b46c6b](https://github.com/ovh/design-system/commit/8b46c6b63831067a19a3e919938e4d933965ad0c))
* **input:** update validity state on isRequired change ([cde1f8a](https://github.com/ovh/design-system/commit/cde1f8a798205f46cd7ee99040770c5ff0d89695))
* **radio:** update validity state on isRequired change ([8a74238](https://github.com/ovh/design-system/commit/8a742389ba5628df076ab0319d83b0861ce0bd8b))
* **range:** add example ([31b6f4b](https://github.com/ovh/design-system/commit/31b6f4b61f8d205396f1b7a99ea28d6fcdb9a952))
* **textarea:** add validityState management ([42cbc3c](https://github.com/ovh/design-system/commit/42cbc3c7d173be11987eb0d5660af935145e16be))



[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


# [18.3.1](https://ovh.github.io/design-system/v18.3.1/?path=/docs/design-system-changelog--page) (2024-11-21)
[compare](https://github.com/ovh/design-system/compare/v18.3.0...v18.3.1)

**Note:** Version bump only for package react-webpack







[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


# [18.3.0](https://ovh.github.io/design-system/v18.3.0/?path=/docs/design-system-changelog--page) (2024-11-05)
[compare](https://github.com/ovh/design-system/compare/v18.2.0...v18.3.0)

### Bug Fixes

* **breadcrumb:** reset is-last attribute on new items setup ([b86f8f2](https://github.com/ovh/design-system/commit/b86f8f2cd95ec24bc6be70229508c8b756528bc0))
* **modal:** do not emit close event on unmount ([5ba3acb](https://github.com/ovh/design-system/commit/5ba3acb98829858581224291c079bbf80d7fe5ae))
* **select:** disabled on load select ([34fa0a4](https://github.com/ovh/design-system/commit/34fa0a4a0532d405178acc6f746b507657b7a216))
* **select:** slot change options ([f523900](https://github.com/ovh/design-system/commit/f523900da93e9e23231bad80fc1f21f8604c7d1f))
* **select:** test ([53b7a84](https://github.com/ovh/design-system/commit/53b7a84c38d64329b077adbed4f1e5def7f8f741))


### Features

* **overlay:** add strategy prop to handle fixed context ([a07df4d](https://github.com/ovh/design-system/commit/a07df4d3a7f64e7c50f0c1e10c0898735e86feb4))



[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


# [18.2.0](https://ovh.github.io/design-system/v18.2.0/?path=/docs/design-system-changelog--page) (2024-10-23)
[compare](https://github.com/ovh/design-system/compare/v18.1.0...v18.2.0)

**Note:** Version bump only for package react-webpack





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


# [18.1.0](https://ovh.github.io/design-system/v18.1.0/?path=/docs/design-system-changelog--page) (2024-10-10)
[compare](https://github.com/ovh/design-system/compare/v18.0.0...v18.1.0)

**Note:** Version bump only for package react-webpack





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


# [18.0.0](https://ovh.github.io/design-system/v18.0.0/?path=/docs/design-system-changelog--page) (2024-08-29)
[compare](https://github.com/ovh/design-system/compare/v18.0.0-alpha.1...v18.0.0)

**Note:** Version bump only for package react-webpack





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


# [18.0.0-alpha.1](https://ovh.github.io/design-system/v18.0.0-alpha.1/?path=/docs/design-system-changelog--page) (2024-08-06)
[compare](https://github.com/ovh/design-system/compare/v18.0.0-alpha.0...v18.0.0-alpha.1)

**Note:** Version bump only for package react-webpack







[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


# [18.0.0-alpha.0](https://ovh.github.io/design-system/v18.0.0-alpha.0/?path=/docs/design-system-changelog--page) (2024-07-30)
[compare](https://github.com/ovh/design-system/compare/v17.2.2...v18.0.0-alpha.0)

### Bug Fixes

* **checkbox:** reset checkbox & radio ([e8f5047](https://github.com/ovh/design-system/commit/e8f5047a6d2590e7a010343f228ad4844ddbb1ac))
* **ods:** forward style correctly to allow [@use](https://github.com/use) usage ([892aa53](https://github.com/ovh/design-system/commit/892aa535be7fdbca08884706d26cb9b9935487c7))
* **project:** set correct latest version ([c3c87db](https://github.com/ovh/design-system/commit/c3c87db50891e8da601bb89f22ed44ff56f71181))
* component reset & clear event order + focus & null value ([b23f705](https://github.com/ovh/design-system/commit/b23f7052d244d8ef33f7724f0a0c10063bf1995b))
* **skeleton:** inline doc & css mixin ([a5e07f3](https://github.com/ovh/design-system/commit/a5e07f3a9353d469b1df04ce83df066425039b48))
* **style:** add link color mixin & fix misc issues ([af92e03](https://github.com/ovh/design-system/commit/af92e036768e5cca0f9b407a6a6f8ae7aae2e13a))
* **style:** prevent multi forward issue ([129114a](https://github.com/ovh/design-system/commit/129114aeece06d528efcc7af896a73744652eedf))
* **switch:** formik dependance ([d7ef4c0](https://github.com/ovh/design-system/commit/d7ef4c06ae605d467abf5bdefd2c44ee4b90b0a5))


### Features

* **examples:** add gallery page with mixin usages ([f323a12](https://github.com/ovh/design-system/commit/f323a1237a1c95bc41fe1bb852204205ae5c2940))
* **examples:** update react form examples ([2687545](https://github.com/ovh/design-system/commit/26875457e4bfe499e45ba335200f5f0e6910c1b8))
* **spinner:** update attr && add migration doc ([3b25c17](https://github.com/ovh/design-system/commit/3b25c17fe2b6827325068f94e3b7cb7c202794a5))
* **switch:** add react example with formik ([91b25ba](https://github.com/ovh/design-system/commit/91b25bae8bfd942c9c22fa72a123a176b69111b3))
* **textarea:** implement component ([5ccf404](https://github.com/ovh/design-system/commit/5ccf404bb45ac4673592e307774016efd8428e66))
* **themes:** add fonts ([ea972a5](https://github.com/ovh/design-system/commit/ea972a57330eeeed43f0c1499d4ec5e12c04fc76))
