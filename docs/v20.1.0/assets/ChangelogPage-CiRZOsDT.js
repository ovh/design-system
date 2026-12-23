import{i as e}from"./rolldown-runtime-COiEfhsA.js";import{t}from"./react-C_39A_FD.js";import{t as n}from"./src-Br7Ks3TH.js";import{P as r,ft as i}from"./index-DR-n7r3P.js";import{t as a}from"./jsx-runtime-DePvh3-m.js";var o=e(t(),1),s=`# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.



[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/ovhcloud-design-system-what-s-new-changelog--docs)


# [20.1.0](https://ovh.github.io/design-system/v20.1.0/guides/changelog) (2026-12-23)
[compare](https://github.com/ovh/design-system/compare/v20.0.0...v20.1.0)

### Bug Fixes

* **accordion, cart:** keep only phrasing content in the accordion trigger ([a3642ff](https://github.com/ovh/design-system/commit/a3642ff280acf38bfbd39aa600a6a1993188670a))
* **breadcrumb, link:** publish types that compile with skipLibCheck off ([7cc661c](https://github.com/ovh/design-system/commit/7cc661c299938fed249c9b977a393931a10ad0cd))
* **breadcrumb:** set aria-expanded on the ellipsis button instead of the navigation ([c26c2be](https://github.com/ovh/design-system/commit/c26c2bed3eae1b9ba4c44aeffa3b455e15f35775))
* **button-group:** keep the checked button checked in a single selection ([5db40c5](https://github.com/ovh/design-system/commit/5db40c5244c1ba3a9283d3c26bdca3c285c24203))
* **cart:** announce the total when it changes ([25f0d27](https://github.com/ovh/design-system/commit/25f0d27aa0c4fa060f3751776af99b888ec0a287))
* **cart:** name each remove button after its product ([3c75fd1](https://github.com/ovh/design-system/commit/3c75fd1f9b71665bc06b3bd62158b26a8d959b14))
* **checkbox, file-upload, toggle:** keep the hidden input from stretching the page ([66cc05e](https://github.com/ovh/design-system/commit/66cc05e58e7e7df58bae67a617439d8b70034235))
* **checkbox, form-field:** name the checkbox group and give each checkbox its own id ([c590fd7](https://github.com/ovh/design-system/commit/c590fd7195fcf6d56e26ea953e87ec28ae8b9184))
* **clipboard, code:** announce a copy made again while the confirmation is shown ([d342306](https://github.com/ovh/design-system/commit/d342306b462a1b78644ba83e600afd371e104d50))
* **clipboard, code:** announce a successful copy to screen readers ([2353f9e](https://github.com/ovh/design-system/commit/2353f9e7f995dcc390b7a8c80a7253337e9caaaf))
* **code:** render no role attribute when the code cannot be copied ([fa35cfc](https://github.com/ovh/design-system/commit/fa35cfc65b389a90227b1b9ab08b9a3ebf62e069))
* **code:** stop shipping react-shiki's stylesheet, which breaks Tailwind CSS v3 builds ([3755601](https://github.com/ovh/design-system/commit/375560130a919bd1eeeacc98fc49e3900bc75b28))
* **combobox:** deselect when the text of a single selection is erased ([77a986e](https://github.com/ovh/design-system/commit/77a986e56a40cd9fe55d76dfbe39956fbfe4d767))
* **combobox:** do not submit with Enter a selection the field no longer shows ([fbc5543](https://github.com/ovh/design-system/commit/fbc5543f4ec782bcaf60453da4b4195952a6d148))
* **combobox:** mark the selected options with aria-selected, not the highlighted one ([bc52e6b](https://github.com/ovh/design-system/commit/bc52e6b5dc1d9ca76da1644124b308dc22532c84))
* **combobox:** select with Enter the option whose label is typed ([3e1072e](https://github.com/ovh/design-system/commit/3e1072eb745a2374215d87dd00ba4a905833a74f))
* **combobox:** submit the selected values with the form ([cf64c24](https://github.com/ovh/design-system/commit/cf64c242d733fc3192a1794a5b29b23b98752adf))
* **command:** draw the shadow around the visible box only ([24209e2](https://github.com/ovh/design-system/commit/24209e2b51532503923b48656a8c3a53ad97a24d))
* **data-table:** name the selection checkboxes, radios and column ([411bd52](https://github.com/ovh/design-system/commit/411bd52c30c7230e45d98029cbb37e5a845ba24e))
* **datepicker:** disable the right week days west of Paris ([80347b6](https://github.com/ovh/design-system/commit/80347b60ec2c56876a403b6bd974486703596220))
* **datepicker:** emit the picked day at local midnight, not at midnight in Paris ([a8bb14d](https://github.com/ovh/design-system/commit/a8bb14dc44981de8e44bf75a10e67fcff48ebc76))
* **datepicker:** give the calendar its own role description ([b71d6c8](https://github.com/ovh/design-system/commit/b71d6c82d99de610767cad28712737044c950c3a))
* **datepicker:** mark the input invalid with the invalid prop ([4ebd5aa](https://github.com/ovh/design-system/commit/4ebd5aafaacd4a07e890b5a5d9ff3820d37d24d2))
* **datepicker:** raise the contrast of the days outside the month ([f67a7b2](https://github.com/ovh/design-system/commit/f67a7b280d1b7a1bfd721b5b57bfcd13bf68922f))
* **datepicker:** show the dates in the language of the calendar names without locale ([7460f29](https://github.com/ovh/design-system/commit/7460f29b80e4d4a578ea68da310e92f6660bb98a))
* **datepicker:** translate the calendar in the language of a regional locale ([fc5a8b0](https://github.com/ovh/design-system/commit/fc5a8b07c90256f3de0183b506f3808edd34dda1))
* **divider:** expose the orientation of a vertical divider ([0c241ae](https://github.com/ovh/design-system/commit/0c241ae44bda104d7babd45a3771209b4b163569))
* **docs:** check that the target of a preview click is an element ([782bd7f](https://github.com/ovh/design-system/commit/782bd7f38fa804e52b39be2213fe6a70bd566584))
* **docs:** count the llms copy of ods-react without the website documents ([5b7790b](https://github.com/ovh/design-system/commit/5b7790bc15577488a3da6e9267ce2f04607d5177))
* **docs:** give each website variant tab its own tabpanel ([3fb31d3](https://github.com/ovh/design-system/commit/3fb31d3f73b38b4546be5492883c789bcb22f311))
* **docs:** give the in-content links and the homepage tiles the deploy prefix ([08f1425](https://github.com/ovh/design-system/commit/08f1425eec0daa968c650e0416edee9da3032278))
* **docs:** give the website galleries their Markdown link ([a0cf860](https://github.com/ovh/design-system/commit/a0cf860c2481ff6d57cc649678c99d465f7f137f))
* **docs:** keep the website llms files out of the MCP bundle ([8bbb72a](https://github.com/ovh/design-system/commit/8bbb72a25bff6b068350858185449a14057bfe27))
* **docs:** say in the name of the recipe tag filter that it matches all tags ([a6a0191](https://github.com/ovh/design-system/commit/a6a01919750ff94dc3adbeaeb737a35f73d4fd21))
* **docs:** say when no recipe carries all the selected tags ([faae087](https://github.com/ovh/design-system/commit/faae087151bf25454e6bce20465aaa6cefc79a5d))
* **docs:** show the recipe previews in the theme the reader picked ([6574ea3](https://github.com/ovh/design-system/commit/6574ea3d859c234040db2df0079dc097216a5b9b))
* **editable:** call onEditChange once, and close when controlled ([8706d76](https://github.com/ovh/design-system/commit/8706d76dd6a8206c1e5be7e2c3b918f5827f9cce))
* **editable:** keep the behavior of a trigger that has its own onClick ([5ad1162](https://github.com/ovh/design-system/commit/5ad116209add4269e2558326a549d7f1f57147d3))
* **editable:** open the field on double click when the display has its own handler ([a71ee6d](https://github.com/ovh/design-system/commit/a71ee6d7f9e8d1416852fe0f9d84d60143bb8a1a))
* **file-thumbnail:** expose the disabled state ([799d8ca](https://github.com/ovh/design-system/commit/799d8ca381026c6201b2abe890e5e60b56844406))
* **file-upload:** describe the trigger with the helper and error of its FormField ([78f054e](https://github.com/ovh/design-system/commit/78f054e982cf0bcaa574f9d5d4d8867021484d7f))
* **file-upload:** name the trigger by the label of the form field ([46b7e1c](https://github.com/ovh/design-system/commit/46b7e1c13688da30eed5ad2c76967bef2ea8302a))
* **input:** stop exposing an unnamed group when the field has actions ([7ddc794](https://github.com/ovh/design-system/commit/7ddc794b26bf6f10e82c4b73c45c0a08285ff2f4))
* **message-bubble:** raise the contrast of the error text ([e6a8d70](https://github.com/ovh/design-system/commit/e6a8d70a573e7b05ee2172eb596b5a64f6c67a56))
* **ods-migrate:** list every link the Link hover property applies to ([b0b7c26](https://github.com/ovh/design-system/commit/b0b7c26300eedc72ff12df90e0741433cbbfa68c))
* **ods-migrate:** name the white label themes in the theme names hint ([a2e6960](https://github.com/ovh/design-system/commit/a2e6960603c38bd53f2a6760fedf1a4e1484f88a))
* **ods-migrate:** rename ods-border-radius-lg to ods-pill, read the v20 Tailwind keys from the preset ([538a5d6](https://github.com/ovh/design-system/commit/538a5d6d0259ee19858ca0a3de06bba738d02ec5))
* **ods-react:** give the node to both refs of an asChild trigger and its child ([88df6b0](https://github.com/ovh/design-system/commit/88df6b0cde22272912a3933ce0f842ee37a5caa1))
* **ods-react:** keep the behavior of an asChild trigger that has its own handler ([5e65269](https://github.com/ovh/design-system/commit/5e65269f92b7d5e84ffa9abbd2670a7007dd7401))
* **ods-react:** run the asChild trigger handlers when the child calls them without an event ([bd8b75c](https://github.com/ovh/design-system/commit/bd8b75cdd8da52cbe846a523af7387130f291a70))
* **phone-number:** render the same country on the server and at hydration ([c291608](https://github.com/ovh/design-system/commit/c291608839d81705729a80c99683568664083c77))
* **phone-number:** render with a locale Intl cannot parse ([045733a](https://github.com/ovh/design-system/commit/045733a89e5bead5947cd4a458953fc75dac9a2d))
* **query-filter:** clear the tags when the clear button has its own onClick ([7e6f5f1](https://github.com/ovh/design-system/commit/7e6f5f1d6158d24f0bfab1967cba143912ae49be))
* **range:** expose the disabled state on its group ([437a48d](https://github.com/ovh/design-system/commit/437a48d5648d4bdd2db5fb27840e74d2be65aa18))
* **recipes:** drop the website search tag, tag the media product card with media ([cb70291](https://github.com/ovh/design-system/commit/cb70291e339b10f2eff5743a4e3e5212c5a4ddd7))
* **recipes:** generate the JSON when the script path goes through a symlink ([b7adb60](https://github.com/ovh/design-system/commit/b7adb60405c087ef21b5efccb821b59a2f99e22e))
* **recipes:** import the JSON generator when argv[1] is not a file ([9da4dbd](https://github.com/ovh/design-system/commit/9da4dbd4d8c93630a11cb621fa290d3eee932c91))
* **recipes:** keep an ODS import whose from starts a line ([9440082](https://github.com/ovh/design-system/commit/9440082bf3240145ad2f168b68b5d4724fefcf7a))
* **recipes:** name the missing variant folders in the generator error ([a9cc6e8](https://github.com/ovh/design-system/commit/a9cc6e88d9786b948fff7f4243210bcc61a7adfb))
* **recipes:** only accept a default example on a recipe without variants ([a40dd9f](https://github.com/ovh/design-system/commit/a40dd9fedfc947fa2c22dd65b14034edf035546f))
* **recipes:** rate the Password Field on its length, below Fair until every rule is met ([790e2c1](https://github.com/ovh/design-system/commit/790e2c164638482097cfd512eecc07e9903e5f1f))
* **recipes:** read every ODS import statement of a recipe file ([f296d41](https://github.com/ovh/design-system/commit/f296d410b3ddd3a848e6f0c06520d6732591e152))
* **recipes:** reject a variant declared twice or put in the tailwind source ([eb88fa8](https://github.com/ovh/design-system/commit/eb88fa8cabaac847bfb38bc0ee20cdbd1f06ebe8))
* **recipes:** require an example per variant, record the exported name of an aliased import ([e45774e](https://github.com/ovh/design-system/commit/e45774e88bc8c6a0426f33b8e24a4039deb1eda1))
* **select:** disable the options of a disabled group, hide the option checkboxes ([a1b8eef](https://github.com/ovh/design-system/commit/a1b8eefe1f3f094348b02c06f43b57eea493cbcb))
* **timepicker:** let a new timezone prop replace the time zone the user picked ([8854bcb](https://github.com/ovh/design-system/commit/8854bcbba720daccb9d713f9223df3e28eedf42f))
* **timepicker:** select the browser time zone, not one whose name holds it ([50f2d43](https://github.com/ovh/design-system/commit/50f2d435b547855d21374c31adc326d736881357))
* **timepicker:** select the same time zone on the server and at hydration ([5c2f270](https://github.com/ovh/design-system/commit/5c2f270ce906229ff8d8b3922d17a7ce24f56998))
* **toggle:** let the label of its FormField check it ([4548766](https://github.com/ovh/design-system/commit/4548766a12b25d9f66616868e3697665ac6010f0))
* **tooltip:** keep the trigger described when the content has an id ([63d25c7](https://github.com/ovh/design-system/commit/63d25c7ff1891710d30b648f2738661fa38982db))
* **tree-view:** name and describe the tree from its FormField and aria props ([e9c8035](https://github.com/ovh/design-system/commit/e9c8035964e34fd17c12f9bdd110e3e7a481c6b4))
* **website:** check a font family read through a local custom property, and allow one token only ([9ec367b](https://github.com/ovh/design-system/commit/9ec367bd6011c5edb2ebb05cd69be5ed7ed3b845))
* **website:** close the holes of the token check ([b8901d1](https://github.com/ovh/design-system/commit/b8901d1bc6b13fdcffb6bd95548d3bb200915fda))
* **website:** draw the focus ring of the faq questions as the other controls ([d516e74](https://github.com/ovh/design-system/commit/d516e74ba03b7bff91c081bf9a56b7973f124a55))
* **website:** fail the json build on an entry the docs cannot render ([a4df3d8](https://github.com/ovh/design-system/commit/a4df3d899f394b13688e4ec1d9cf4486dc8f9023))
* **website:** fix the cascade of the layouts and the focused hero action ([a09b31a](https://github.com/ovh/design-system/commit/a09b31a1344278b70a98485abdc2064cf3f337b1))
* **website:** flatten the FAQ item props and load the hero media eagerly ([47021e0](https://github.com/ovh/design-system/commit/47021e09788eb6510868620c2eceb539297efd1d))
* **website:** give the faq questions the heading level when there is no title ([e4146a6](https://github.com/ovh/design-system/commit/e4146a67f111fa9bfe2b0b340d7090f1cdfedaa9))
* **website:** give the hero breadcrumb and description the on-brand colours ([c1fb82e](https://github.com/ovh/design-system/commit/c1fb82e354b83dbd77074dbcfc66ca64c59a853d))
* **website:** keep the colours of a badge nested in the hero breadcrumb or rich text ([20106c2](https://github.com/ovh/design-system/commit/20106c2adcf96d3b4d7a0112cef92a5a7f3d6c84))
* **website:** keep the colours of a component that paints its own surface in the hero slots ([c16714c](https://github.com/ovh/design-system/commit/c16714c3c3692f79508ae8bd281070443f312424))
* **website:** keep the hero readable on every theme, and let rich-text links wrap ([ea50ce4](https://github.com/ovh/design-system/commit/ea50ce4dfed556917200521318f998d203d771c5))
* **website:** keep the sections within their container in the content-box model ([0993e22](https://github.com/ovh/design-system/commit/0993e226be1e176a34e04ebdb8665b574b5ce492))
* **website:** move to vite 6.4.6 and repair the lockfile ([69b0589](https://github.com/ovh/design-system/commit/69b05895e3edcea69717156deea453f588bb43c0)), closes [#1236](https://github.com/ovh/design-system/issues/1236) [#1195](https://github.com/ovh/design-system/issues/1195)
* **website:** name the search landmark of the hero ([fb9448c](https://github.com/ovh/design-system/commit/fb9448ca66e7b88474aee6cede0d372c91b36f96))
* **website:** put the search button of the hero on its field ([53436d0](https://github.com/ovh/design-system/commit/53436d0c7c3b453422224da4824c0a359d90fcae))
* **website:** report the raw values of the background, text-decoration and font-family declarations ([d405048](https://github.com/ovh/design-system/commit/d405048e2ab6420dbeed158905e95f8ff2b0623b))
* **website:** report token violations on their own line ([330f4b8](https://github.com/ovh/design-system/commit/330f4b8a880032ca8c19d7904244a71dd29d3eb3))
* **website:** share the css hook, step the container, let links wrap ([6df0785](https://github.com/ovh/design-system/commit/6df0785d39ad73ce1134775a8590284700f71c0c))
* **website:** share the faq items between the variants ([cf497a3](https://github.com/ovh/design-system/commit/cf497a3675fb074728de2b33e8ec5499d3b31119))
* **website:** show the label of the hero search field ([e2bc3ef](https://github.com/ovh/design-system/commit/e2bc3ef84aa41815300068b52a445420c350dac1))
* **website:** show the search label as the hint when the hero has no placeholder ([e890a80](https://github.com/ovh/design-system/commit/e890a80fbeb4b72593d4109a3579ee202a9f70d0))
* **website:** space the rich text headings and style the faq answer links ([35ff7ae](https://github.com/ovh/design-system/commit/35ff7aea122f37e3c9f05676c0082d95a8388448))
* **website:** step the inline padding of the full-width bands ([b701d83](https://github.com/ovh/design-system/commit/b701d83de00f44997476ce538ab3f423f00c5939))
* **website:** underline the text media links as the rich text ones ([9462170](https://github.com/ovh/design-system/commit/946217085b62556d1b73ef7246d4f2b7ccff2a3c))
* **website:** wrap long words instead of widening a phone page ([ed35149](https://github.com/ovh/design-system/commit/ed35149df5635740c239a01d6fb5c772258cfcd2))


### Features

* **breadcrumb:** name the navigation in the breadcrumb locale by default ([d64711a](https://github.com/ovh/design-system/commit/d64711adfa24c19c8a2e250b6c0c9a8567a1d2b8))
* **datepicker:** translate the calendar names and name each grid ([d1dd4bf](https://github.com/ovh/design-system/commit/d1dd4bfb5132921ee0a977a348c64a99bbda532e))
* **docs:** add the website section to the navigation ([92301c7](https://github.com/ovh/design-system/commit/92301c73e79ee4c44663cb5cee60117bae599aa5))
* **docs:** document the website components and recipes ([2ff7f2b](https://github.com/ovh/design-system/commit/2ff7f2bcefd1a6e5b9dd0c2fd729ef59dd4dec52))
* **docs:** filter the recipe gallery by tag ([6e3cf56](https://github.com/ovh/design-system/commit/6e3cf56609fc461da0d2184250850911dcd19ca3))
* **docs:** index the website entries for search and llms ([0cd5f60](https://github.com/ovh/design-system/commit/0cd5f607ef370691524282fbb6deea8125851d62))
* **docs:** offer the white label theme in the brand select ([abf5221](https://github.com/ovh/design-system/commit/abf52213b284e076c6183f0c2110be596b2cbc60))
* **docs:** pre-render every page so that its text shows before the scripts ([f3393ca](https://github.com/ovh/design-system/commit/f3393caf21c82c3060f368a3fb2e47804e367ba0))
* **docs:** shape the loading skeletons on the page they stand for ([ec38efb](https://github.com/ovh/design-system/commit/ec38efb5760f28091502156df6ed55690a455df0))
* **docs:** show the tags of a recipe as links to the filtered gallery ([b113d2a](https://github.com/ovh/design-system/commit/b113d2acee54060c3f88b5bc63a08bfbe7a831f3))
* **ods-migrate:** write a bug report on an internal error ([83f178b](https://github.com/ovh/design-system/commit/83f178bd46dc2d99e16488a1fe118277b144bd89))
* **recipes:** add the Checkbox Tile Group and Radio Tile Group recipes ([03928c4](https://github.com/ovh/design-system/commit/03928c4c9c5d5ededfb28118ac8a43d863f5f7e5))
* **recipes:** add the Password Field recipe ([216cac6](https://github.com/ovh/design-system/commit/216cac66c0ef04236e87ace2fa85035c9c708cd8))
* **recipes:** check that each example renders a declared variant or the default ([6bbecd4](https://github.com/ovh/design-system/commit/6bbecd46e584423e6f1ba190a0313e915fde15f2))
* **recipes:** let a recipe declare variants and examples, add the website and media tags ([3b3fd21](https://github.com/ovh/design-system/commit/3b3fd21174e6264ddfb48a4705d5a1ec96f174ca))
* **skip-link:** add a component to skip the blocks repeated on every page ([f8f6801](https://github.com/ovh/design-system/commit/f8f68010201608ac2e7b568a9c61a8ed997288fb))
* **tailwind:** generate a Tailwind v3 preset on the ODS tokens ([9fdaf59](https://github.com/ovh/design-system/commit/9fdaf595029ca4a8bfdb0897e47717e5b849a13b))
* **themes:** add the white label theme ([049ce12](https://github.com/ovh/design-system/commit/049ce12532297f8c2f3cbb6be1a15e57baed305e))
* **visually-hidden:** add a component that hides content from the screen only ([f15eb93](https://github.com/ovh/design-system/commit/f15eb9389b20e3a25bfecfb397ed828d91c2b70d))
* **website:** add the faq recipe ([5c208a2](https://github.com/ovh/design-system/commit/5c208a2d368590b53a208a3af4fc68d11fad9ff5))
* **website:** add the hero recipe ([dbad089](https://github.com/ovh/design-system/commit/dbad0897e7245b5587eccbfc2305b75b27756c00))
* **website:** add the rich text component ([178045b](https://github.com/ovh/design-system/commit/178045b2c2f3a29625fc32d7a4b438c98132f1ee))
* **website:** add the text media recipe ([494d128](https://github.com/ovh/design-system/commit/494d1289e2cd8e1088f31d3ff1f51ca94894d14d))
* **website:** check that stylesheets only use v20 tokens ([8559ff7](https://github.com/ovh/design-system/commit/8559ff7450a41928967b085342bb99201f771b60))
* **website:** scaffold the ods-website package ([b1477cb](https://github.com/ovh/design-system/commit/b1477cb9559b0fe5d84c559ff28cfe8b4d02604b))


### Performance Improvements

* **docs:** load every page ahead of the click ([afdd445](https://github.com/ovh/design-system/commit/afdd445632a962fc6eda003ec1f66102310929e8))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/ovhcloud-design-system-what-s-new-changelog--docs)


# [20.0.0](https://ovh.github.io/design-system/v20.0.0/guides/changelog) (2026-11-12)
[compare](https://github.com/ovh/design-system/compare/v20.0.0-alpha.0...v20.0.0)

### Bug Fixes

* **docs:** address the 20.0.0-alpha.0 docs QA ([1ac32ef](https://github.com/ovh/design-system/commit/1ac32ef1746d045a31e707cd360f7073fcee362f))
* **docs:** escape every html special character in the demo frame srcdoc ([5de6496](https://github.com/ovh/design-system/commit/5de64965bec3ecee12ecac9d4e4a671108b2e14c))
* **docs:** keep the 2 s demo timeout running through re-renders ([41fc847](https://github.com/ovh/design-system/commit/41fc847111b25b09a2bca8ca68bda421562c9257))
* **docs:** show a demo even when its fonts fail to load ([1eb4231](https://github.com/ovh/design-system/commit/1eb4231b2ee90745a0a42b98ee1527a1a5c72418))
* **ods-migrate:** anchor the --ods- names built at runtime on the start of the name ([5cee21e](https://github.com/ovh/design-system/commit/5cee21e46e822fc4c435cb1434bcaad86ea88054))
* **ods-migrate:** find the markers of a script in linear time ([8e99845](https://github.com/ovh/design-system/commit/8e998450a2e89f1f3bddd8c2ce55e8d85138818e))
* **ods-migrate:** keep files that are not UTF-8, never write a --read folder ([ac479fc](https://github.com/ovh/design-system/commit/ac479fcd46dc43ff3d59620e14a40f0f3f82c700))
* **ods-migrate:** keep the caller's value on a wrapper, and a byte order mark ([0f4a66b](https://github.com/ovh/design-system/commit/0f4a66bf96ce38bafa3a117ef05ff95fac7c6437))
* **ods-migrate:** keep the v19 theme for the ods 18 components ([192d3cc](https://github.com/ovh/design-system/commit/192d3cc183178427ecdd1d69e45c5d0664b1086b))
* **ods-migrate:** mark every removed theme path, read token roles in the right scope ([b274c63](https://github.com/ovh/design-system/commit/b274c634bca4ceeb9c0d6bca326b57609e275511))
* **ods-migrate:** never put code into the comment before a removed attribute ([80a67b8](https://github.com/ovh/design-system/commit/80a67b88f58cb6ff39adabf6bf830ff4f4395d8f))
* **ods-migrate:** paint the outline of a focused element with the focus role ([c617149](https://github.com/ovh/design-system/commit/c6171491dfb8b3a7967846b7d1c188368d290681))
* **ods-migrate:** read a ring box-shadow as a border ([d79c801](https://github.com/ovh/design-system/commit/d79c80136e852cd53824900edcf393626a405f12))
* **ods-migrate:** rename only the whole font name, leave pnpm overrides to pnpm-workspace.yaml ([b677d40](https://github.com/ovh/design-system/commit/b677d405a284729f48f6a5a97e885b1137d60422))
* **ods-migrate:** warn that a renamed class may override a different look ([d1c7796](https://github.com/ovh/design-system/commit/d1c779697892afccf741ee7cc91fd6970a903061))
* **ods-migrate:** write out the parts of a childless element rendered through a wrapper ([c561e8b](https://github.com/ovh/design-system/commit/c561e8b72551bcf1c07882fb8e3523c863e911a9))
* **ods-migrate:** write package.json edits that install, and finish a run that cannot write ([38d41db](https://github.com/ovh/design-system/commit/38d41db7fa4dcb61229fc5b6afaf9a2695ffbdd0))
* **phone-number:** draw the focus outline of each field over the other ([dbb0ccd](https://github.com/ovh/design-system/commit/dbb0ccddf05f9d5d768c6962601bd7e222cf0ce0))
* **recipes:** name the fields and icon buttons of six recipes ([984a790](https://github.com/ovh/design-system/commit/984a79020943ff824d9ba00f82e35cafd4c980d2))
* **recipes:** pass the range input labels through a constant ([89330bc](https://github.com/ovh/design-system/commit/89330bcd314cc8ae621adedc94db877897e3d545))
* **select:** keep the hidden native select from stretching the page ([11fa7ee](https://github.com/ovh/design-system/commit/11fa7eeb0e8cb565414142a9c3d65956a157e599))
* **themes:** exclude ods-migrate from the retired-token check ([84f2af9](https://github.com/ovh/design-system/commit/84f2af967d3bba614f1c30b70ea38ef99e63b8f2))
* **themes:** exclude the root changelog from the retired-token check ([8b83483](https://github.com/ovh/design-system/commit/8b834837e03dfabca9202283b143ad7f0e7e69ce))
* **themes:** type the stylesheet exports for TypeScript 6 ([f64ab0a](https://github.com/ovh/design-system/commit/f64ab0aa46d5341ae1f9c12283a74f7a346c9963))


### Features

* **ods-migrate:** add the v19 to v20 codemod, lint rules, configurator and coverage harness ([9368079](https://github.com/ovh/design-system/commit/9368079acaec2c0c91d2cd0b795d8b8dc5195fb5))
* **ods-migrate:** follow the values given through a typed component's props type ([b80bfd3](https://github.com/ovh/design-system/commit/b80bfd3902867a056e5d1f507ddd67a95c25c4ef))
* **ods-migrate:** leave alone the files a .odsmigrateignore or --ignore names ([32a6ba4](https://github.com/ovh/design-system/commit/32a6ba4898348cf4ddb517c2788989472555c1af))
* **ods-migrate:** point an app's own palette at the v20 palette ([4c363ff](https://github.com/ovh/design-system/commit/4c363ffde6948dd32892229ffc0add428f1e015a))
* **ods-migrate:** read a component library of another repository without changing it ([6561b36](https://github.com/ovh/design-system/commit/6561b364b2b66804741db39bc431e1c4e5962e8b))
* **ods-migrate:** record a decided place, never join a split declaration in a string ([8d9ef6e](https://github.com/ovh/design-system/commit/8d9ef6ec5529ffcec9f43e6b3353dd135507b67e))
* **ods-migrate:** rewrite the removed Switch to Tabs variant="switch" ([1fbe062](https://github.com/ovh/design-system/commit/1fbe06273dcada8ba62de2c27eccbc495466d119))
* **ods-migrate:** write the values of the removed string enums where the app reads them ([39f3383](https://github.com/ovh/design-system/commit/39f338393371b24b84088f56eb01ed99bf2b2163))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/ovhcloud-design-system-what-s-new-changelog--docs)


# [20.0.0-alpha.0](https://ovh.github.io/design-system/v20.0.0-alpha.0/guides/changelog) (2026-11-05)
[compare](https://github.com/ovh/design-system/compare/v19.7.3...v20.0.0-alpha.0)

### Bug Fixes

* **accordion:** address review feedback ([da20e08](https://github.com/ovh/design-system/commit/da20e087b5c53a38f82286fffd3d015d57dccd9d))
* **accordion:** fall back to medium for an unknown emphasis ([415d5ca](https://github.com/ovh/design-system/commit/415d5ca2c66e60a65ebd6aa2bccac9ceaca26e4d))
* **accordion:** repoint the emphasis styles on the semantic layer ([33ead4a](https://github.com/ovh/design-system/commit/33ead4ae7a9ef9d76174b06e475a378e012c4b9e))
* amend ci tests ([d261919](https://github.com/ovh/design-system/commit/d261919cb5e8f12ca41926ac1e7db232c9e9c5d1))
* **badge:** keep the 19.7.3 heights and give the pill room on its sides ([f7d050e](https://github.com/ovh/design-system/commit/f7d050e4cce6c76a8b0b349ebbda66a8fef00ef6))
* **badge:** name the medium status custom properties after their emphasis ([2b7a511](https://github.com/ovh/design-system/commit/2b7a511663d918d6ed29f4ebb0f5cb375b0a4df5))
* **badge:** repoint the emphasis styles on the semantic layer ([a0f6dce](https://github.com/ovh/design-system/commit/a0f6dce708f13152559683d6435bcc8a288db017))
* **ci:** graft the previous release tag instead of merging it ([31a053e](https://github.com/ovh/design-system/commit/31a053e4cef3a28181fbde1d623a9070eac984ba))
* **ci:** keep latest on the newest final version ([553a3b0](https://github.com/ovh/design-system/commit/553a3b02732d1990f634df14333b9349e06b0ac8))
* **ci:** make the release process safe for v20 and its prereleases ([9ca51ea](https://github.com/ovh/design-system/commit/9ca51ea0a55ca28498e4a2992f07d69f1ce40cc6))
* **ci:** point the changelog latest link at a URL both doc sites resolve ([aaa142a](https://github.com/ovh/design-system/commit/aaa142ab42317610c242e56027f0ac550aea7091))
* **ci:** read the breaking note in the graft guard as the changelog parser does ([b4cb9a1](https://github.com/ovh/design-system/commit/b4cb9a123715602842a26cd8275bfbff7e9b0532))
* **ci:** read the commit type from the header only in the graft guard ([0a80544](https://github.com/ovh/design-system/commit/0a80544e706d355e5de494443bed5ffc40702d0e))
* **ci:** refuse to graft the previous tag onto a commit the changelog lists ([ae4ef0b](https://github.com/ovh/design-system/commit/ae4ef0b920192bb7d86f2a341accdfcf1f63a990))
* **ci:** stop the graft on a native git revert too ([2a08b5a](https://github.com/ovh/design-system/commit/2a08b5afdc2b3a0e75042ea7856c01bd299e9f83))
* **clipboard:** keep a clipboard without control at the width of its trigger ([d8ecc92](https://github.com/ovh/design-system/commit/d8ecc92376a5260322f24602fa12afdbcd625342))
* **combobox, command, query-filter:** skip the option scroll on pointer highlights ([39a14f3](https://github.com/ovh/design-system/commit/39a14f335fd9e03bfcfe9a311a48a58f0d99bfc8))
* **command:** add anatomy ([5a0d083](https://github.com/ovh/design-system/commit/5a0d08376c75be75f8568c78daec758fdcce4dc9))
* **command:** align trigger typing with the modal trigger for TypeScript 6 ([5183610](https://github.com/ovh/design-system/commit/5183610c074695c263d290496165def42e74cb6a))
* **command:** APGfixes ([35dc20c](https://github.com/ovh/design-system/commit/35dc20ca188a8ff95e0094b7bf777faa6046109b))
* **command:** e2e ([c941b57](https://github.com/ovh/design-system/commit/c941b57fd35a6ac0032582e718375c45df741cd8))
* **command:** handle reviews ([7e7fcc1](https://github.com/ovh/design-system/commit/7e7fcc120bfe3169bc095aa2664d4918d59f3486))
* **command:** order the icon import and stop asserting the highlight mid-render ([7d4eeb3](https://github.com/ovh/design-system/commit/7d4eeb35cb0a88140c2fc447721c0cd8f32d1b77))
* **command:** review returns ([a77a664](https://github.com/ovh/design-system/commit/a77a66406962da044831c23da8ab4a50985da2f6))
* **command:** use default text in Badge ([d260219](https://github.com/ovh/design-system/commit/d2602199b4272908f677bfc490e8e7d5702417e0))
* **core:** adapt command component and dev stories to the upgraded toolchain ([5b6ac4c](https://github.com/ovh/design-system/commit/5b6ac4cb7c9dcf61a987db80644e9a242ba383c5))
* **core:** review returns ([0bf6d7d](https://github.com/ovh/design-system/commit/0bf6d7d85e5c1b56c429b067f00d5d4064578c65))
* correct html list semantics on safari ([f916a62](https://github.com/ovh/design-system/commit/f916a62078d810dafa9b32732e0b72303b706fad))
* **data-table:** make the sort headers keyboard operable ([51ff108](https://github.com/ovh/design-system/commit/51ff108dfceeff519ce0887b6c1bf873cc008f21))
* **docs:** a11y and resilience quick wins ([abcef53](https://github.com/ovh/design-system/commit/abcef53ef062af718f0c342a0cc167011701e65a))
* **docs:** align the sidebar logo and version select on the left ([c0a2e34](https://github.com/ovh/design-system/commit/c0a2e34c94313d40ce15eb73e5dbdb198e688e32))
* **docs:** anchor the enum headings of the technical tab ([ee0092f](https://github.com/ovh/design-system/commit/ee0092fd80da9911d9367dff1e65ddfa659dbe1e))
* **docs:** app-height shell layout, footer always visible, drop the token field ([134de72](https://github.com/ovh/design-system/commit/134de72b3710b433be9e702d6b9ddc9083d2d14c))
* **docs:** bold sidebar sections and unclipped selects ([ee20eab](https://github.com/ovh/design-system/commit/ee20eabba91b1ed0ebdfb6573b475c109f55155c))
* **docs:** bring back View as Markdown as a plain link ([6f8e9b6](https://github.com/ovh/design-system/commit/6f8e9b6fa01ddf230a54fe095618bcc8f6bc7398))
* **docs:** bring the content pane back to its position on back and forward ([41dc738](https://github.com/ovh/design-system/commit/41dc738ef25e674dfe14b9c2a4b1ad45a6cedf26))
* **docs:** build the v19 previous major link from the component folder ([f0cfbc9](https://github.com/ovh/design-system/commit/f0cfbc901dbdea79d5a6e1b531046beab7ef3734))
* **docs:** center the logo at the top of the sidebar ([cd5a5d8](https://github.com/ovh/design-system/commit/cd5a5d80d06555034eaaa6da2b84149a5a4c2aef))
* **docs:** clean canvas borders, open sandbox in a new tab ([7b9e6b0](https://github.com/ovh/design-system/commit/7b9e6b0b97039e8236c381e0bcece4521dd5b5b5))
* **docs:** dark form fields, kbd baseline, search palette UX ([993eeba](https://github.com/ovh/design-system/commit/993eeba5c74ac57eb8878108ef331cc352552bfa))
* **docs:** darken Blue Jeans with its dark theme ([fb1ebb6](https://github.com/ovh/design-system/commit/fb1ebb6d5add40aeb6c3f089722b2ebedeece34b))
* **docs:** default code layout and url-bound component tabs ([4705400](https://github.com/ovh/design-system/commit/47054007c357460c58f566611016c0acc6301991))
* **docs:** drop level-1 doc headings duplicated by the topbar title ([29de0ae](https://github.com/ovh/design-system/commit/29de0ae7045e68faa27d29f5942d4e66cc531dc4))
* **docs:** drop the dark chrome roles no theme declares ([90971b6](https://github.com/ovh/design-system/commit/90971b6288faa01e3686f6923796226d01614f67))
* **docs:** drop the Examples heading the Examples tab repeats ([e11e54c](https://github.com/ovh/design-system/commit/e11e54cca19d977e14ec22afdaa75f3e50ce4dd2))
* **docs:** drop the Status Modal summary taken from a variant section ([7e2019a](https://github.com/ovh/design-system/commit/7e2019af9abfe6a29581d4d16e72568898e3e7fa))
* **docs:** follow the content pane in the ToC scroll-spy ([4aa7cb6](https://github.com/ovh/design-system/commit/4aa7cb6916a2a976f37496dfe2a98f795b23ff7e))
* **docs:** frame each Component Gallery preview once ([f5afce0](https://github.com/ovh/design-system/commit/f5afce04393ddc9130a906c9e2bbf2a28b698c4a))
* **docs:** give repeated headings unique anchors ([84ccdbf](https://github.com/ovh/design-system/commit/84ccdbf95fc7e70e6b11f18622e4ef3aac311fd1))
* **docs:** give the dark chrome the new container and track roles ([18be5af](https://github.com/ovh/design-system/commit/18be5af5f1f0f0f1071fd53106de210eaa651ba9))
* **docs:** give the section headings more room above than below ([982b8f4](https://github.com/ovh/design-system/commit/982b8f450ed82c0cacd0ec4d548e394bb959e9ae))
* **docs:** give the sidebar one left edge and a compact header ([b223ced](https://github.com/ovh/design-system/commit/b223cedcc8e8439ba2da8b44319336cc4d04b91d))
* **docs:** harden the docs platform following the PR review ([31ae09b](https://github.com/ovh/design-system/commit/31ae09bf8fa9ce3377b876702ad2a41b4ab89733))
* **docs:** keep a nested unknown path off the page it starts with ([52b0922](https://github.com/ovh/design-system/commit/52b0922fcfbf0e166e1f26cfd8ce710f06fa9b71))
* **docs:** keep a pinned deployment on its own version in the version select ([206e8c2](https://github.com/ovh/design-system/commit/206e8c21264a17e7e91f5d39911bbd14be3275ab))
* **docs:** keep demo frames still while their overlays are used ([e295cc9](https://github.com/ovh/design-system/commit/e295cc950d57b51421accf251b9048c71f17b1fd))
* **docs:** keep dialogs and removed popups out of the demo frame overlay height ([7a2cf1e](https://github.com/ovh/design-system/commit/7a2cf1e962e0dcbcda740e0c2da156caf1ee3faa))
* **docs:** keep heading anchors out of names, land union deep-links ([1ad7ac7](https://github.com/ovh/design-system/commit/1ad7ac7dba902b7c1dc46f65672ca47de67ed6e5))
* **docs:** keep sidebar selects inside their column ([80e3047](https://github.com/ovh/design-system/commit/80e30477b907b866b1ef103aa8eb0ec0f50cb163))
* **docs:** keep the anatomy tree expanded, no collapse ([daef698](https://github.com/ovh/design-system/commit/daef6987cc11a8b95f58c255b2d66c03847ce741))
* **docs:** keep the brand logo readable in dark mode ([41d0585](https://github.com/ovh/design-system/commit/41d058578a596162497ac60637bd812d26e366f1)), closes [#000e9](https://github.com/ovh/design-system/issues/000e9)
* **docs:** keep the control icons visible in the dark chrome ([c35cff7](https://github.com/ovh/design-system/commit/c35cff7e29b7cd005a09b747bc9f9664e6ad9f0c))
* **docs:** keep the focus rings whole inside the demo frames ([ed705f1](https://github.com/ovh/design-system/commit/ed705f1f836f548b03a4963473042b76261a0d2b))
* **docs:** keep the guide demos off the component pages ([c1fe1a1](https://github.com/ovh/design-system/commit/c1fe1a1b41dec86f4120a49d114cd68bfa209d13))
* **docs:** keep the page of a URL with a trailing slash ([9e9122b](https://github.com/ovh/design-system/commit/9e9122bc9f8d60aab686694566297522a7004706))
* **docs:** keep the recipe gallery grid driven by its own width ([0350901](https://github.com/ovh/design-system/commit/03509014c390fde19ee3c0ec42b3ff93da7e5784))
* **docs:** keep the release links in the changelog headings ([fbdf913](https://github.com/ovh/design-system/commit/fbdf91303138c28e3b5e05dbdac95b031d97828a))
* **docs:** keep the router entry when the table of contents sets the hash ([335509f](https://github.com/ovh/design-system/commit/335509f212a0d35da1c31a81f971e2231da82a5d))
* **docs:** keep the story sources intact in the llms exports ([1f98c1f](https://github.com/ovh/design-system/commit/1f98c1f4859163352d468e0aa1bb4fd1141e3fbb))
* **docs:** keep the table of contents readable and reachable on narrow screens ([733088c](https://github.com/ovh/design-system/commit/733088cef63c552e1ed6e5fc885a6391eda61d1d))
* **docs:** keep the toc tree expanded, no collapse ([c7110db](https://github.com/ovh/design-system/commit/c7110db89a816bb0537a75d2482a225560305776))
* **docs:** keep the toc, the palette and the search index in sync with the page ([f6f7522](https://github.com/ovh/design-system/commit/f6f75222f25f534cd4185aaabd09f49dec41a810))
* **docs:** keep the topbar and the demo frame body on the raised surface ([7d1694a](https://github.com/ovh/design-system/commit/7d1694a908744bdb3d5824f6078e994a7c6636f5))
* **docs:** keep the type identifiers of the props table whole ([630a0ea](https://github.com/ovh/design-system/commit/630a0ea91a0c7f376c504a68e8a0ef3dac2b9e3f))
* **docs:** lead the homepage Components tile to the gallery ([82527a2](https://github.com/ovh/design-system/commit/82527a25f4e1ed5899e808bba8a1bb5d8ffb26b7))
* **docs:** leave the root pages of the sidebar at the TreeView's own indent ([03d71c7](https://github.com/ovh/design-system/commit/03d71c729c1df4e209afa5104eb2e26aae987743))
* **docs:** legible dark mode via neutral ramp and code theme sync ([a6311c3](https://github.com/ovh/design-system/commit/a6311c39c02f3de609af1e7b708ecdacdfdd2b86))
* **docs:** legible link colors in dark ([17f09fb](https://github.com/ovh/design-system/commit/17f09fbacb64f0a59ecb6aa5af7cebd9bb1a0b86))
* **docs:** legible select text and primary controls in dark ([5fc21f9](https://github.com/ovh/design-system/commit/5fc21f992e81944c736d4896f41181a24a941e76))
* **docs:** legible tree hover and selected states in dark ([74b78c4](https://github.com/ovh/design-system/commit/74b78c4ead7522daca260c6143cf6e420eb813a0))
* **docs:** let a recipe preview wider than its card scroll ([a4bca0c](https://github.com/ovh/design-system/commit/a4bca0c2189ef95ddae0b2a137ca04c2650eedcc))
* **docs:** let a sidebar section click do one thing ([f2f9698](https://github.com/ovh/design-system/commit/f2f96987fa60908f9e0813634769ddc6a924f5ff))
* **docs:** link the previous major page of the components born in v19 ([75d06e0](https://github.com/ovh/design-system/commit/75d06e03c2a76106033c01365c7fc32d2784a023))
* **docs:** list only the sections in the table of contents of a long page ([166d234](https://github.com/ovh/design-system/commit/166d234d73780d4d72cc2cee1bd07c11bd9316b8))
* **docs:** make the gh-pages deploy fail-safe on registry errors and version collisions ([6f4160f](https://github.com/ovh/design-system/commit/6f4160ff0107a8347aac6322653b34e776986ead))
* **docs:** match badges, dedupe content hits and fix snippet contrast in the palette ([d742ccb](https://github.com/ovh/design-system/commit/d742ccb2da0f34f671e03b220f23b692b729e816))
* **docs:** message spacing and icon alignment in mdx content ([13d6294](https://github.com/ovh/design-system/commit/13d62942d6a76cab78f0ff690bca11a7722179ad))
* **docs:** move overview description out of the identity card ([f430e6b](https://github.com/ovh/design-system/commit/f430e6b6100a634044dc6819712687b0313881c8))
* **docs:** name the topbar selects, the demo frames and the component tab panels ([f1ce77a](https://github.com/ovh/design-system/commit/f1ce77ab35ef8f062ca1e2d23c4f9df30ee8b15c))
* **docs:** nest the recipe cards of a component page under its recipes heading ([20bda1f](https://github.com/ovh/design-system/commit/20bda1f1e331f71a7944ba8ce66810ffa3d21bc2))
* **docs:** open a new page at the top of the content pane ([9bbf645](https://github.com/ovh/design-system/commit/9bbf645091063dd7962dd8b718cd45b6c849b75d))
* **docs:** open and scroll the sidebar to the page being read ([4be2281](https://github.com/ovh/design-system/commit/4be2281dc785c6d4115dda756851817c1f2ab91c))
* **docs:** open the demo dropdowns on their trigger again ([9ee54e0](https://github.com/ovh/design-system/commit/9ee54e0528e9844744f0d72e1d5c7aee5f9954f7))
* **docs:** open the sandbox and anatomy dropdowns on their trigger ([4e17293](https://github.com/ovh/design-system/commit/4e17293745f9523f2b2d34fe02562546aef2f32a))
* **docs:** order helpers section below components ([bc83b9e](https://github.com/ovh/design-system/commit/bc83b9e205e26f98d4114b5121fbe441e56b8aa3))
* **docs:** overview description beside the metadata card ([80d2164](https://github.com/ovh/design-system/commit/80d2164995ec5d756fd735bd0a1feb90736966e5))
* **docs:** pick the Theme Generator theme with a button group ([0cabf41](https://github.com/ovh/design-system/commit/0cabf410186af9a5f12f905d097380c7de5092f4))
* **docs:** pin the sidebar settings to its foot and tidy the badges ([4996f1c](https://github.com/ovh/design-system/commit/4996f1cc7dadbc641828d9095046e4b342bc2e82))
* **docs:** put View as Markdown above the table of contents ([0e3444c](https://github.com/ovh/design-system/commit/0e3444c50743283111111df7e15ea96046c10607))
* **docs:** reach the last component tabs on a narrow screen ([6c8225d](https://github.com/ovh/design-system/commit/6c8225d53e167a8737ca2653597d258306bd1124))
* **docs:** read semantic tokens for the search snippet and the heading anchor ([cee15e3](https://github.com/ovh/design-system/commit/cee15e30c3eb7a92868f2cb8ac01ee0bc6741450))
* **docs:** read the component outline as the page renders it ([0f90b21](https://github.com/ovh/design-system/commit/0f90b21a8db36f602521048c7bee2c3917c4674c))
* **docs:** read the component outline from the MDX tree ([3ee7652](https://github.com/ovh/design-system/commit/3ee7652003ffda13a7013ebd0f73edf3f29543c6))
* **docs:** render anatomy in a frame, restore nested tree and dashed highlight ([555a3de](https://github.com/ovh/design-system/commit/555a3decf70b67dd60e1de111e1603f6a0a103fc))
* **docs:** render the Markdown links of the content with the ODS Link ([abc5f07](https://github.com/ovh/design-system/commit/abc5f0703b4454f9d1073937660a533af0dfc192))
* **docs:** render the Markdown quotes with the ODS blockquote preset ([5f99f19](https://github.com/ovh/design-system/commit/5f99f198e6a9d95aacb4f2f24aa939d519384812))
* **docs:** replace an already-deployed current version on gh-pages ([fcfaad1](https://github.com/ovh/design-system/commit/fcfaad1275d4d9e58ca24c19ee7ca253f1be04b0))
* **docs:** resolve cross-component canvas demos in guides via from= ([914ef78](https://github.com/ovh/design-system/commit/914ef786918ba428a2eb0f27053401589ba73937))
* **docs:** restore share modal copy and limitations note ([ffc94d7](https://github.com/ovh/design-system/commit/ffc94d75633d1c1f6b2ed8851ad6a852e54b6b4e))
* **docs:** set the code blocks apart from the page and color them by language ([c4b2403](https://github.com/ovh/design-system/commit/c4b24030d2c866b992d3f2f7890cb503f711fce0)), closes [#f2f2f2](https://github.com/ovh/design-system/issues/f2f2f2)
* **docs:** set the dark code blocks on the light theme's code navy ([44a6934](https://github.com/ovh/design-system/commit/44a693446c1ff3240c91bf2a5f629c0fcf0827d7))
* **docs:** set the Markdown link small, beside the On this page title ([e57467b](https://github.com/ovh/design-system/commit/e57467b68714df5d5ab2110f8194335b2b2a2a51))
* **docs:** share the helpers inventory and the heading anchor with the technical tab ([1baa060](https://github.com/ovh/design-system/commit/1baa060e21966c12090b92894770c331b855074f))
* **docs:** show the Markdown link on the Recipe Gallery and not on an unknown component ([b57eeaa](https://github.com/ovh/design-system/commit/b57eeaade6be808df34aa0ebd000c3548644281d))
* **docs:** show the version number on the latest channel ([fcb5768](https://github.com/ovh/design-system/commit/fcb5768212af457d4f4effc900a2260be6a2d41f))
* **docs:** sidebar icons on top-level entries only ([cd35425](https://github.com/ovh/design-system/commit/cd35425c9343e8b6652c90af9bbfac4cfa5afce4))
* **docs:** skip every kind of code fence in the component outline check ([df3486a](https://github.com/ovh/design-system/commit/df3486aa6e14b5cff459ed4586a145c231c8be37))
* **docs:** skip the quoted code fences in the component outline check ([8cd5840](https://github.com/ovh/design-system/commit/8cd5840b5c61cdb272ead66ff243bd84cfa221d1))
* **docs:** stop anatomy render loop, restore tree selection ([db0b155](https://github.com/ovh/design-system/commit/db0b1556ea8ca5ea47d70db169ac81740ddc7288))
* **docs:** theme raw markdown links for dark legibility ([2cd525f](https://github.com/ovh/design-system/commit/2cd525f2161d677d3f92229c83dd89d6d1cebf1e))
* **docs:** tighten share modal with a header title ([4eadf3c](https://github.com/ovh/design-system/commit/4eadf3ca18aa28261a277f7eee7e9d55409338aa))
* **docs:** use brand color for the logo ([e0fff32](https://github.com/ovh/design-system/commit/e0fff328b50f83f2238221b072ae47c6cbd9c234))
* **docs:** visible code surface in light mode ([67d8512](https://github.com/ovh/design-system/commit/67d8512f263a6078b178ea869f16c7d7ca149226))
* **drawer:** give a custom content id to the dialog machine ([9318bd2](https://github.com/ovh/design-system/commit/9318bd23cbd6d3f9267172a2b12cbc1e5f212769))
* **drawer:** hide the closed content so that Tab cannot reach it ([da620b5](https://github.com/ovh/design-system/commit/da620b5f959bddba2f29e85fde39917e77d6e272))
* **drawer:** keep closed drawers inert to pointer events ([c0e17c3](https://github.com/ovh/design-system/commit/c0e17c375f3c9490a8d2a395a6dc3bf560d70e34))
* **drawer:** return focus to the trigger when closing without backdrop ([988234c](https://github.com/ovh/design-system/commit/988234cda62457d42893a818a4b9f506ae19af5c))
* **drawer:** review returns ([bd3e535](https://github.com/ovh/design-system/commit/bd3e535c8f5b568a3fec3e900c1f32d608774404))
* **examples:** check the new layer order in the Tailwind example app ([b3c1fbc](https://github.com/ovh/design-system/commit/b3c1fbc4f6a15e9624dba021137b2a4c85a401e5))
* **file-upload:** let the theme set the error ink of a hovered row ([00c8c36](https://github.com/ovh/design-system/commit/00c8c36468600744bf7dea3d4483c8d1f7bd3a22))
* **form-field:** link the label to the id the field actually renders ([0cf79c9](https://github.com/ovh/design-system/commit/0cf79c9f6a24c69c2883e7bdad0dc1189a7322a8))
* **input:** even out the gap around in-field action buttons ([e2007f8](https://github.com/ovh/design-system/commit/e2007f8309fa5dd61c774fda55442d03dcf48c15))
* **input:** keep the in-field inset on the container ([e8f65d4](https://github.com/ovh/design-system/commit/e8f65d441ccafea54a85652d296eca1a5ee100f0))
* **Input:** restore stories with content adornments and fix import paths for new docs platform ([4da9333](https://github.com/ovh/design-system/commit/4da93336526fc7f96fbad282a025ee7fcbdc4875))
* **Input:** split helper and error in LoginForm, disable native validation ([8bdf781](https://github.com/ovh/design-system/commit/8bdf7816465a1204323ec05bab5a9a7cc1bbc38d))
* **Input:** validate LoginForm on submit and show errors in FormFieldHelper ([82f7006](https://github.com/ovh/design-system/commit/82f70063a8bfd01085d3368b833afcecdf455d03))
* **link:** keep the visited color on hover ([3546508](https://github.com/ovh/design-system/commit/3546508770aa68252427c8e04ee6e494df3b72c1))
* **link:** stop throwing on click when no onClick is given ([c603c3b](https://github.com/ovh/design-system/commit/c603c3b431915cc9e181f347ae33e9d1624b7e05))
* **link:** underline a link at rest so that its color is not its only cue ([6fd611d](https://github.com/ovh/design-system/commit/6fd611dcdc9f6b20cc27c1d7f0eefa32bd53cdb1))
* **llms:** review returns ([1f22aee](https://github.com/ovh/design-system/commit/1f22aee3d4e798d9c0c16c18a3e55f1f2c0b7079))
* **markdown:** bundle the non-dom entity decoder so the library loads on the server ([4863c8b](https://github.com/ovh/design-system/commit/4863c8b8a2760896c3846ef17279d873f2116466))
* **mcp:** address review feedback ([4e04a60](https://github.com/ovh/design-system/commit/4e04a607e112b24d59fbee2e5bf9ff120d24a13a))
* **mcp:** bound the page reads of search_docs and stop caching the failed ones ([a2af279](https://github.com/ovh/design-system/commit/a2af279968fe864682baeaae6f6320a317d534c8))
* **mcp:** build the package before its CI tests ([587a4d7](https://github.com/ovh/design-system/commit/587a4d71f7e4da2e8ffcad9bd56ad96f48e6b7ef))
* **mcp:** derive the guide-count check from the docs index ([1ccda1e](https://github.com/ovh/design-system/commit/1ccda1eefffb9de9b4b9af6fbd0c86ff18be29f1))
* **mcp:** document the real source precedence and guard the build ([5fca527](https://github.com/ovh/design-system/commit/5fca527b31f086b79751c78873b8df1170699bb1))
* **mcp:** keep the page reads inside the documentation set ([885df6f](https://github.com/ovh/design-system/commit/885df6f27a1ce789792859e8c2ad64030e574858))
* **mcp:** rank a short slug found inside the query after closer suggestions ([066b05b](https://github.com/ovh/design-system/commit/066b05be62445bef11716544a58f5d459a4c2612))
* **mcp:** reach the camelCase helper names in get_guide ([93d5321](https://github.com/ovh/design-system/commit/93d5321017a92159974f45a70e43415b22d216ce))
* **mcp:** reach the helpers documentation pages, keep local paths out of answers ([cafed46](https://github.com/ovh/design-system/commit/cafed46d81d6603b4b748319a0581e75d667fb8a))
* **mcp:** read the docs of the nearest installed ods-react only ([39ebed1](https://github.com/ovh/design-system/commit/39ebed1bb928869e56b9ef7d70cefaa7e8633828))
* **mcp:** read the resolved values and the references of the v20 tokens ([dbe8e71](https://github.com/ovh/design-system/commit/dbe8e71e8d8532aa0e4fc369149a4ec4a7296fc3))
* **mcp:** rebuild the ods-react llms set the tests read when it is missing or stale ([aa7ad5f](https://github.com/ovh/design-system/commit/aa7ad5f52ef1596f720fbbe22c0ad9243a76993d))
* **mcp:** resolve loose component slugs and suggest fuzzily ([2227c25](https://github.com/ovh/design-system/commit/2227c250d2bae0001d84417196de01e4c27b9a12))
* **mcp:** say that a failed page read is retried on the next call ([4d2373e](https://github.com/ovh/design-system/commit/4d2373e8a225d18f3de0ceb9730ef443eae9b6d0))
* **mcp:** say why a pinned version cannot load its index ([47ff00c](https://github.com/ovh/design-system/commit/47ff00c5d8a2313cc8cb6f3edf6d2edb13eebfda))
* **message:** keep the 19.7.3 size of the high emphasis ([29b29dc](https://github.com/ovh/design-system/commit/29b29dcccdf97379719d26af9622102db2185500))
* **message:** read the minimal neutral surface in high emphasis ([3bf2e7f](https://github.com/ovh/design-system/commit/3bf2e7fc11fcb4d506aa144c3c10b418dbfd7d6c))
* **message:** repoint the emphasis styles on the semantic layer ([98cefc0](https://github.com/ovh/design-system/commit/98cefc034e320ff52904fc64ceee63a534bc28eb))
* **modal:** draw the overlay shadow, as the other overlays ([6efb0dd](https://github.com/ovh/design-system/commit/6efb0ddda219ca2c245820c6d57ded2d8b58fd20))
* **ods-react:** apply the browser language once mounted, so the hydrated markup matches the server ([930dc91](https://github.com/ovh/design-system/commit/930dc91852a476e430d35faaf156ce9baf45dcc2))
* **ods-react:** document the base value of a component custom property ([872b46f](https://github.com/ovh/design-system/commit/872b46f61e2ac517c83a040a7b4b60283cea9f44))
* **ods-react:** document the custom properties read only with a fallback ([f667878](https://github.com/ovh/design-system/commit/f667878365c67af7f6487894fbc4a84364c47dd2))
* **ods-react:** document the fallback of a custom property as its default ([2920907](https://github.com/ovh/design-system/commit/29209078664987ffc85231a8ec9f58865e0f7972))
* **ods-react:** fall back to English when no browser language is known ([db6c651](https://github.com/ovh/design-system/commit/db6c651f40b2d6b4b5987c4ae950de124b46918d))
* **ods-react:** type the removed v19 props never ([9dc039e](https://github.com/ovh/design-system/commit/9dc039ea3e75230ed7f4d818d7ebb01548cfe748))
* **prompt-input:** give the attach and send buttons a default name ([b4ebd86](https://github.com/ovh/design-system/commit/b4ebd86645f4a02398cb56d7a7ebbd5d1227c5ac))
* **prompt-input:** story typo ([cb9b636](https://github.com/ovh/design-system/commit/cb9b63690ad7efd4bc7af57d2bf46a965c5833c0))
* **query-filter:** apply aria-label and aria-labelledby to the field ([061a5a8](https://github.com/ovh/design-system/commit/061a5a85a340fe25916a5c10ad3692d1edd92f72))
* **recipes:** give the feature list tooltip icons an accessible name ([c91504a](https://github.com/ovh/design-system/commit/c91504a8386db577a7c5d399c9af919272c5e414))
* **recipes:** keep the button role of the feature list tooltip triggers ([db6c190](https://github.com/ovh/design-system/commit/db6c190d1d1c6771eae154cef561ee0627c4a09c))
* **recipes:** prevent build fail if empty directories remains in src/components ([af85ef7](https://github.com/ovh/design-system/commit/af85ef747cd7ff04596a0d99bd0b81986dbb0e3e))
* **storybook:** complete the displayed story imports ([c70b3a6](https://github.com/ovh/design-system/commit/c70b3a6f025640280b971a9352dbb07b34580967))
* **storybook:** review returns ([5e4aed1](https://github.com/ovh/design-system/commit/5e4aed16dcc9cacf21cf99408b1de136785d07dc))
* **storybook:** use configured npm registry to fetch version list ([c7667e3](https://github.com/ovh/design-system/commit/c7667e38d999c5794b0738f987ab869694885a0b))
* **tabs:** name the scroll arrows of the tab list ([3d177bc](https://github.com/ovh/design-system/commit/3d177bc48cf7bfde0460c674a5bee4e58dc720fd))
* **tailwind:** put the ODS layers under components, and check theme.css in the linters ([0fae858](https://github.com/ovh/design-system/commit/0fae858d2db1ab5f1f5a0c89128f7282b7cef3f9))
* **themes:** draw the edge of the overlays in aluminium dark ([689a989](https://github.com/ovh/design-system/commit/689a9893ec45ebbcb676d861e844f4f9657740b6))
* **themes:** exclude every What's new page from the retired-token check ([20cba95](https://github.com/ovh/design-system/commit/20cba95677b926362dc4bddb8dab0d0b4f78d337))
* **themes:** follow the aluminium dark review in blue-jeans dark ([31c268d](https://github.com/ovh/design-system/commit/31c268d0c93d3e606e4f924f77630bfe1d7bf8ff))
* **themes:** give shadow-control a shadow, not none, so that it composes ([2c761f4](https://github.com/ovh/design-system/commit/2c761f47afd2b16b90df60128d9e220e6213f146)), closes [#0000](https://github.com/ovh/design-system/issues/0000)
* **themes:** give the blue-jeans Skeleton its shimmer back ([40f41c8](https://github.com/ovh/design-system/commit/40f41c8cf1bd7cec7b388bd048f7a3179b216581))
* **themes:** give the green and orange ramps real dark tints ([e820ec6](https://github.com/ovh/design-system/commit/e820ec601d0725d7d2916df2ceaecbb2b0633d87))
* **themes:** give the hovered FileUpload error row 4.5:1 in both dark themes ([9c51593](https://github.com/ovh/design-system/commit/9c515931819ec94d04a25f2afd5c635d6c876255))
* **themes:** give the invalid border 3:1 in blue-jeans dark ([6487f97](https://github.com/ovh/design-system/commit/6487f979da6cf4c7dd5e50c99cd7d09e3f155e92))
* **themes:** give the Meter fill 3:1 in blue-jeans dark ([4fc4331](https://github.com/ovh/design-system/commit/4fc4331e5c7b76195b5f3e4bdeb6c5c2f2d91bad))
* **themes:** make the first chart series a fixed color ([dd82697](https://github.com/ovh/design-system/commit/dd826974a2d4e5d09221592d06983c29333dc6d2)), closes [#0050d7](https://github.com/ovh/design-system/issues/0050d7)
* **themes:** migrate the v19 checked fill to surface-control-solid ([209f042](https://github.com/ovh/design-system/commit/209f0427e9de40e010c4d31dda7275184f316fdb))
* **themes:** stop mapping two v19 tokens to roles their readers left ([f043c21](https://github.com/ovh/design-system/commit/f043c215fd3405fb0b6c9ff16ab0190621f56bfe))
* **themes:** whiten the logo, invert the control fill and darken code in aluminium dark ([40da465](https://github.com/ovh/design-system/commit/40da46563073d0264f2cedd366af63dc434def7c)), closes [#000e9](https://github.com/ovh/design-system/issues/000e9)
* **toggle:** keep the thumb and the invalid label readable in the dark themes ([00fe00d](https://github.com/ovh/design-system/commit/00fe00d05144a4be64cb4c89138638d4c78f10a1))
* **tree-view:** carry the checked state on the treeitem in multiple mode ([71a20df](https://github.com/ovh/design-system/commit/71a20df628fa45afb9e8e0bb8af0023f7f4767c1))


### Features

* **accordion:** add the emphasis prop ([aa2020c](https://github.com/ovh/design-system/commit/aa2020cceac2db1848db28473c71048d379f93f0))
* **badge:** add the emphasis prop ([4cbc59c](https://github.com/ovh/design-system/commit/4cbc59c79fad688170c88b83fd3ce992ae4550c9))
* **badge:** add the status prop and deprecate color ([d6675ac](https://github.com/ovh/design-system/commit/d6675ace857d247ac55a9970cf8d299c5c057709))
* **button:** add the status prop and deprecate color ([bdac21d](https://github.com/ovh/design-system/commit/bdac21dd75798b86e5b33bac2d1edf251a1fb310))
* **button:** drop the information, success and warning custom properties ([a793477](https://github.com/ovh/design-system/commit/a793477328fdc763e9bb19e16fc555345d8da016))
* **button:** name the Sass mixins and custom properties after the emphasis ([9e33993](https://github.com/ovh/design-system/commit/9e339936b5cbd930f319fc3a81ef411064c6c707))
* **button:** replace the variant prop with emphasis ([aac761b](https://github.com/ovh/design-system/commit/aac761b7453609a944e77c52d8c09ffafa71ffaa))
* **card:** add the status prop and deprecate color ([8e3ec26](https://github.com/ovh/design-system/commit/8e3ec26b00e0a998a6b099645d13b46acb7d5089))
* clean useless comments ([a8e6c37](https://github.com/ovh/design-system/commit/a8e6c37836ad5a53766da3244ad85775a29ec4da))
* command component ([9154337](https://github.com/ovh/design-system/commit/9154337edae139773a32d225c8ce293551e24668))
* **command:** pnpm adaptations ([38ae58d](https://github.com/ovh/design-system/commit/38ae58d487c7a718b83cd3c54f378b3640fc1a2c))
* **core:** bump minor dependencies ([c1018d6](https://github.com/ovh/design-system/commit/c1018d62d72f06faa1e30aaed5d940bd938ec4d8))
* **core:** move examples to dedicated pages ([f4ca44f](https://github.com/ovh/design-system/commit/f4ca44fe932af9472e729a1c62c896cd3dcb63a4))
* **core:** remove demo pages ([da1c5b2](https://github.com/ovh/design-system/commit/da1c5b2ca145d2c1a4280aaea86081e06134273b))
* **core:** update RELEASING.md ([2227253](https://github.com/ovh/design-system/commit/22272536fc8292beebdb9f9f56dd05e729a31f8a))
* **divider:** deprecate the color prop until v21 ([395068a](https://github.com/ovh/design-system/commit/395068a18185e63d6b98cdd2196ed34637df341e))
* **docs:** add a category filter to the component gallery and use the ODS Link ([f5ea84f](https://github.com/ovh/design-system/commit/f5ea84fb59ae6ddd423010edb708680195c568a8))
* **docs:** bootstrap the docs platform PoC — portable stories in isolated frames ([ff6b74f](https://github.com/ovh/design-system/commit/ff6b74f86b65d43ed7a7a7a44e51d740cf19249b))
* **docs:** check the outline of the component pages at build time ([345245c](https://github.com/ovh/design-system/commit/345245cbd39c69fb7614f75d64e0e1453e23cc91))
* **docs:** codemod support for static pages ([6687021](https://github.com/ovh/design-system/commit/6687021f2715cbf426b6fb1e4cf61c24bbf1e261))
* **docs:** content-driven demo frame sizing ([c47511c](https://github.com/ovh/design-system/commit/c47511c67f234ad7af10904a5ccfab3411f9309b))
* **docs:** deploy under gh-pages version subpaths ([5090a52](https://github.com/ovh/design-system/commit/5090a5288f0cc21cb6566a481c8b6645d4ffed7f))
* **docs:** document the MCP server in the AI Agents section ([4ed2678](https://github.com/ovh/design-system/commit/4ed267819c3afcf9cee9d1d90e44c0ade30639f1))
* **docs:** drop the topbar and the background image from the Welcome page ([ddc4b03](https://github.com/ovh/design-system/commit/ddc4b03ff6e5b213d5875779a5af48ee663f2e35))
* **docs:** flatten Recipes into a Recipe Gallery and one full page per recipe ([6df3ec9](https://github.com/ovh/design-system/commit/6df3ec90dfc661d21513ea181c3c0df7bd87c5d0))
* **docs:** full-text palette search, markdown links and heading anchors ([420bc60](https://github.com/ovh/design-system/commit/420bc608939345ba80b6f390e2a7c4688afb00c9))
* **docs:** full-width content, tabs use the switch variant ([ff96c7b](https://github.com/ovh/design-system/commit/ff96c7ba4856e0aa423a9c871e1ea685d9e5601c))
* **docs:** gather the troubleshooting entries in their own guide ([8634473](https://github.com/ovh/design-system/commit/863447337344b6da6bb5f11074e0495316c65bb5))
* **docs:** helpers section with function specs and demos ([436e235](https://github.com/ovh/design-system/commit/436e2352b3b0f1b2d91d65ff2ba2d56f23034550))
* **docs:** hide the Welcome and Roadmap pages from the sidebar and the search ([ac11a4b](https://github.com/ovh/design-system/commit/ac11a4ba18a3d248e8664242854bdb7183dce806))
* **docs:** homepage and static guide pages ([738e5cf](https://github.com/ovh/design-system/commit/738e5cf8d0f2ad1f1dd90a6ff077614633fa85c1))
* **docs:** icon component with a searchable gallery tab ([c0b8fed](https://github.com/ovh/design-system/commit/c0b8fed3bb845711ef9b90b593e9005f7cee6887))
* **docs:** import the 54 remaining components ([b0459f2](https://github.com/ovh/design-system/commit/b0459f2d92446aa77d0a1b4e0c6067e47bef6f69))
* **docs:** index each recipe page in the search palette ([a1573e1](https://github.com/ovh/design-system/commit/a1573e158b3bd8c9b5a46ef8ab7652a8b0ac818e))
* **docs:** inline copyable code snippets with light and dark themes ([a78d577](https://github.com/ovh/design-system/commit/a78d577d6d7b7ce39773502fd2aa5c56cdc4d316))
* **docs:** interactive anatomy on the technical information tab ([55c0d96](https://github.com/ovh/design-system/commit/55c0d962abbd2595a030808ce8897908f430190c))
* **docs:** keep the committed llms model through the platform switch ([25593e1](https://github.com/ovh/design-system/commit/25593e1852dbb51500c4719de149c8fa901f251b))
* **docs:** latest channel, themed select icons and leaf-only tree icons ([e700d26](https://github.com/ovh/design-system/commit/e700d2655bfaa7c881f22a7e230a59a480816686))
* **docs:** lead the empty search palette with where to start ([3288214](https://github.com/ovh/design-system/commit/3288214ee1228880032992200e8364ad6a47aa8f))
* **docs:** link each page to the previous and next one of the sidebar ([c41341a](https://github.com/ovh/design-system/commit/c41341a1161a1b00d1d9eb1c9148616b8bad4bba))
* **docs:** migrate Input component doc to neutral format and add content adornments sections ([6e6269c](https://github.com/ovh/design-system/commit/6e6269cf271201d8195cad93e30fc9b49b0d1b76))
* **docs:** monaco sandbox spike — live TS editing with the full ODS type graph ([1bd5e6e](https://github.com/ovh/design-system/commit/1bd5e6e07a90d39139da925c94a135c3b0a2f518))
* **docs:** move the color scheme to the topbar and gather the Markdown actions in one menu ([20b6c21](https://github.com/ovh/design-system/commit/20b6c21a7a30e0dbff71901d87f2745645263199))
* **docs:** native llms emission honoring the legacy contract ([0a2f4c8](https://github.com/ovh/design-system/commit/0a2f4c8f2b3282580e8934c511a52f3a985e80ff))
* **docs:** neutral content format, mdx pipeline and automated migration ([de147bb](https://github.com/ovh/design-system/commit/de147bb6581643d902ad2a2c668bc649ac5b35a9))
* **docs:** neutral-format React 19 migration guide, versions list as a build prereq ([058d815](https://github.com/ovh/design-system/commit/058d815eaea5edc1f5eb2730440af8f689c5ce7e))
* **docs:** new and deprecated badges on the nav tree ([4c94072](https://github.com/ovh/design-system/commit/4c940721577f65e2e6dec66bb195bfc85471d710))
* **docs:** note native attributes each component extends ([31aa934](https://github.com/ovh/design-system/commit/31aa9345a3c407ed3f85a4dd94de453b99a6a99f))
* **docs:** ods icons in the sidebar tree, dark toggle moved to the sidebar ([cbcfa13](https://github.com/ovh/design-system/commit/cbcfa13a757c91ad658b36550f3d33e4b621f21e))
* **docs:** ods shell, working shell dark mode and sandbox prefetch ([401a2e9](https://github.com/ovh/design-system/commit/401a2e9cdb376ae4b53806319da65b79e4c4f781))
* **docs:** ods skeletons while demo frames and the sandbox load ([93b07e3](https://github.com/ovh/design-system/commit/93b07e3a3815378d8d147a12a8be2161c0ee2628))
* **docs:** open the galleries from their sidebar section ([a2af281](https://github.com/ovh/design-system/commit/a2af28134493f311edfe793a435d03e89e9e7441))
* **docs:** order the examples and give them a table of contents ([142023b](https://github.com/ovh/design-system/commit/142023b79db8b9934129e489998df5ead6d02e74))
* **docs:** ovhcloud brand logo and selects in the sidebar ([88a54cc](https://github.com/ovh/design-system/commit/88a54cc453e00ca5edeb450ed72672c4fe576243))
* **docs:** page toc, flat nav and ods links in the shell ([7eb7285](https://github.com/ovh/design-system/commit/7eb7285e01b670bae54de87475e0356ef290b6bf))
* **docs:** per-component recipes at the bottom of examples ([80394bd](https://github.com/ovh/design-system/commit/80394bd70eb67690bf7cf2159ace0970b6334e26))
* **docs:** per-demo source display and native llms emission ([f8b382d](https://github.com/ovh/design-system/commit/f8b382decc974e36c45fc96349dc9af71d4c306f))
* **docs:** poc day 2 — production build, style mirroring, sandbox robustness ([2087d70](https://github.com/ovh/design-system/commit/2087d7091dcb41d9a2108d67896c730ab24e25b1))
* **docs:** polish the doc page layout: Card, raised ToC, centered 80ch column ([5f18003](https://github.com/ovh/design-system/commit/5f18003245dac8100ec0eb483b6d6d779f7a0590))
* **docs:** port storybook doc components to the neutral contract ([1a74e43](https://github.com/ovh/design-system/commit/1a74e43084307e87c3d5cd37d1e6df895a9e93ba))
* **docs:** recipes section with live pattern previews ([8734243](https://github.com/ovh/design-system/commit/87342430ede12251721a9959a0e35fded628176d))
* **docs:** redesign sandbox as a two-pane playground ([3efd2d8](https://github.com/ovh/design-system/commit/3efd2d870957556d92a5836ca73a1e1a431e422c))
* **docs:** reorganize the sidebar navigation and add icons to the guides tree ([4236735](https://github.com/ovh/design-system/commit/4236735146d61b4fc52d4fccb4905e74bd3dffe4))
* **docs:** replace the storybook package with the docs platform ([f398e41](https://github.com/ovh/design-system/commit/f398e4118cff0c842cfc5f23c637d0ab3ac538c8))
* **docs:** resizable sandbox panes and error tooltip ([b3dfe57](https://github.com/ovh/design-system/commit/b3dfe5756225ba6036bd9ecf10401865e1ed3c2a))
* **docs:** responsive layout for the docs platform ([8e896cd](https://github.com/ovh/design-system/commit/8e896cd84736c44916d4a7989a6740546b821289))
* **docs:** retire the Roadmap page ([b630826](https://github.com/ovh/design-system/commit/b63082692ac575d8fc6b9be62cad9421e28916c4))
* **docs:** rework the sidebar selects and align the search hint on the input style ([f69a0e5](https://github.com/ovh/design-system/commit/f69a0e57c19d4509fbf1f4431d28eb4c1c887ec7))
* **docs:** sandbox inline errors, short share links, fullscreen, resize fix ([30a1063](https://github.com/ovh/design-system/commit/30a1063b2c5f62b0ddef2fefa0aea512668e9c16))
* **docs:** sandbox reset, share modal, theme-synced editor ([e2d533e](https://github.com/ovh/design-system/commit/e2d533e04acf92e10f0d315be30f82759ddbede7))
* **docs:** sandbox splitter with button handle and orientation toggle ([fc9cfe6](https://github.com/ovh/design-system/commit/fc9cfe6002aa0139213d6be30baa505f2e4f661a))
* **docs:** scroll-spy selection in the toc tree ([ea2cedd](https://github.com/ovh/design-system/commit/ea2cedd61e54183d616a2b06a5759737f07eb9af))
* **docs:** set the display settings in the topbar and the page aids in the page ([9a8652f](https://github.com/ovh/design-system/commit/9a8652f4cf91b5317b7e7bb985c9d928e6afa7a2))
* **docs:** share the row between the related recipes of a component ([6ebb8f9](https://github.com/ovh/design-system/commit/6ebb8f9558e4d119aad9a53b494f4cc791d20406))
* **docs:** shell — treeview sidebar, command-k search, url routing ([fa4d5c2](https://github.com/ovh/design-system/commit/fa4d5c27575b38383118046b5445a20b3cdc2fea))
* **docs:** show a not found page instead of bouncing unknown links home ([1acf394](https://github.com/ovh/design-system/commit/1acf394f86186387187d6f6ed40855a3ca42441c))
* **docs:** show the dark scheme with the ODS aluminium-dark theme ([912f865](https://github.com/ovh/design-system/commit/912f8650e5b1a96ac3fecbf2a32136b8b035db76))
* **docs:** show the Default view of every component in a card grid on the Component Gallery ([89cd40e](https://github.com/ovh/design-system/commit/89cd40e6057233b11a6552ce89f313e7b82ffc92))
* **docs:** show the install command per package manager in tabs ([5aba971](https://github.com/ovh/design-system/commit/5aba971bdfdc672b5238f87b1f23d5d4b2ddb21d))
* **docs:** split nav into guides and reference trees ([89caa19](https://github.com/ovh/design-system/commit/89caa19aae7eebc5ed28226a38f09e473dca98a4))
* **docs:** split What's new into one page per major version ([18756e0](https://github.com/ovh/design-system/commit/18756e04f5f0b3ecdbce80f1a9f57ec3da5c19c1))
* **docs:** style the View as Markdown topbar link as an outline button aligned right ([f0c9be1](https://github.com/ovh/design-system/commit/f0c9be141088728d9104e4e5afb600a8cad4161c))
* **docs:** succeed the storybook package on npm as @ovhcloud/ods-docs ([35b0788](https://github.com/ovh/design-system/commit/35b0788bac534b8428f0774563711a3b9bbb4c23))
* **docs:** technical information tab from typedoc data ([b6142a9](https://github.com/ovh/design-system/commit/b6142a99b8af1ae2761f90c374675a823dd04d83))
* **docs:** theme and version selects in the topbar ([99f9f4e](https://github.com/ovh/design-system/commit/99f9f4e19993bf4e41c1731bb1be9ccf42daac8a))
* **docs:** theme generator tool ([daad7bb](https://github.com/ovh/design-system/commit/daad7bb4c5405d2087e43433da198b81647274fe))
* **docs:** toc as an ods tree view ([841fcc4](https://github.com/ovh/design-system/commit/841fcc420d85718659e1b21bcf7ea88fa674d5d6))
* **docs:** unified demo canvas with toolbar and open-in-sandbox ([2cb4be3](https://github.com/ovh/design-system/commit/2cb4be36cb2a7978aad54629ba5eaa40b56e91d9))
* **drawer:** add backdrop attribute ([3a61821](https://github.com/ovh/design-system/commit/3a61821d10180e78ec7101d1373b330fb473a2fe))
* **drawer:** lock page scroll and close on backdrop click when the backdrop is shown ([570a487](https://github.com/ovh/design-system/commit/570a4872488371202a089f33a7a77c0baf51f6a8))
* **examples:** add a Tailwind v4 example app ([6f446c9](https://github.com/ovh/design-system/commit/6f446c965825a6261cd5c1420f897a34e0aad93f))
* **form-fields:** give every form field the same default width ([5479021](https://github.com/ovh/design-system/commit/547902197c8b9b6cbca5331f17a6017a8668ca5d))
* **input:** add startContent and endContent adornments ([8fe37af](https://github.com/ovh/design-system/commit/8fe37af10f9890af32941c2b1ad9e67a5f27a2ad))
* **Input:** review returns ([5c29f6f](https://github.com/ovh/design-system/commit/5c29f6f9fdf3babd278310b82aacb106dfeaafec))
* **llms:** auto update version number ([95607b9](https://github.com/ovh/design-system/commit/95607b93b31ba097a9eda0258dda0b9dafb1637f))
* **llms:** make Storybook extraction deterministic ([5dc64d5](https://github.com/ovh/design-system/commit/5dc64d533f9ed2dace17f9493948eebe51f5f043))
* **llms:** regenerate assets for the restructured documentation ([66f2eb7](https://github.com/ovh/design-system/commit/66f2eb78676024ed3c2fb7b492c5c9da91ceff9e))
* **llms:** self-describing files, JSON index and idempotent generation ([5634999](https://github.com/ovh/design-system/commit/56349997b77b82c7883a29e4d4632bbd936d47ef))
* **mcp:** expose the ODS documentation to AI assistants over MCP ([171cc5d](https://github.com/ovh/design-system/commit/171cc5de0f93223a2c8125020dbb7c9559256788))
* **message:** add the emphasis prop and remove variant ([60d7add](https://github.com/ovh/design-system/commit/60d7add1de0efc22f001f7ace6b04f9a33ce636a))
* **message:** add the status prop and deprecate color ([5144b3c](https://github.com/ovh/design-system/commit/5144b3cf38c37ba1c7024789b9825deea94af72a))
* **modal:** deprecate the color prop of ModalContent until v21 ([e125c38](https://github.com/ovh/design-system/commit/e125c3874600247aaa2fa1914e4c5e865bc179ef))
* **ods-react:** add React 19 support ([8323e06](https://github.com/ovh/design-system/commit/8323e06b33b639b88e265fe87aa6c933af61482d))
* **ods-react:** drop the Button and Tag custom properties no style reads ([35ba200](https://github.com/ovh/design-system/commit/35ba200e49a7daa9c069cde5568d45861077662f))
* **ods-react:** log each deprecation warning once ([e5bc3a4](https://github.com/ovh/design-system/commit/e5bc3a48ab1fb96d30aedd35a37732680a03a3a4))
* **ods-react:** name the accent and brand custom properties after their status ([da6e082](https://github.com/ovh/design-system/commit/da6e082ad68430bdd2c73a460560e465ff040bd7))
* **ods-react:** remove the APIs deprecated in v19 ([632fc69](https://github.com/ovh/design-system/commit/632fc692bef89a4b5adaeaea5717f88ffcf20891))
* **ods-react:** remove the deprecated color props ([3e48600](https://github.com/ovh/design-system/commit/3e48600d51ef8dae03376fca08a40cffb4fc6859))
* **ods-react:** ship llms documentation locally in the package ([68842a6](https://github.com/ovh/design-system/commit/68842a6e75d4832d5493bc41d6cadadcc98dadc6))
* **ods-react:** stop the status mixins on an unknown value ([3d2c7ab](https://github.com/ovh/design-system/commit/3d2c7abd137d5a4f889487028d4189b3dbfb23df))
* **pagination, toggle:** warn once when rendered without children ([0ade7f6](https://github.com/ovh/design-system/commit/0ade7f657d350baba1d14665867fd57e6580cb36))
* **pagination:** allow usage of links ([8aef19a](https://github.com/ovh/design-system/commit/8aef19afbaa9b944a4e2ff52779935413e8c9bfe))
* **recipes:** show the Database feature list in Feature List and Feature List Product Card ([cd7c04d](https://github.com/ovh/design-system/commit/cd7c04d62b5c8ce92328a43a705af1d0b08a8f7a))
* **spinner:** add the --ods-spinner-color property and deprecate color ([9336e19](https://github.com/ovh/design-system/commit/9336e1951ca69dfde25e1d9eed7846d98f0e322b))
* **storybook:** migrate command to the examples page pattern ([44970e4](https://github.com/ovh/design-system/commit/44970e4610de9c6bcd268823e7368f4401dff398))
* **storybook:** move faq & roadmap ([4bfa10e](https://github.com/ovh/design-system/commit/4bfa10e73a899f82d39f326468444811d1603375))
* **storybook:** move recipes from technical-information to examples page across all components, update generator templates, and fix chat recipe scrolling the whole page ([9580e6f](https://github.com/ovh/design-system/commit/9580e6f5d0e7cc89e882611a9d0e68770521ea22))
* **storybook:** redesign homepage and restructure sidebar navigation ([cfc6ad5](https://github.com/ovh/design-system/commit/cfc6ad5395fa4b072642b9ceb921c22dd3dc4b3a))
* **storybook:** review returns ([ebb2ac1](https://github.com/ovh/design-system/commit/ebb2ac10cf46ef1e05905949a0ae0762a3b16e80))
* **table:** replace the variant prop with a striped boolean ([b808cd7](https://github.com/ovh/design-system/commit/b808cd78e32bd0bd3189627d186805dc8c6db850))
* **tabs:** add mountStrategy to choose when inactive panels content is rendered ([753fff4](https://github.com/ovh/design-system/commit/753fff43e20d3f1781adfeeebd91b4284a8cbc04))
* **tag:** add the status prop and deprecate color ([e668916](https://github.com/ovh/design-system/commit/e66891603cfa2e2d23ef990a2dfe79df5f715030))
* **tailwind:** map the Tailwind v4 utilities to the ODS tokens ([ae50e1e](https://github.com/ovh/design-system/commit/ae50e1ed076f57fbc1b2fbb63e39ba6ef3567418))
* **themes, ods-react:** add the aluminium dark theme and rewire components for it ([4fae554](https://github.com/ovh/design-system/commit/4fae5541a17e876a16cf9984a52024792178ae23))
* **themes:** add the blue-jeans dark theme on the aluminium dark model ([b063739](https://github.com/ovh/design-system/commit/b0637398e295ccd257ccaa1aa34338fd78abcdc0))
* **themes:** align the blue-jeans theme with the v19 look ([a28c3cc](https://github.com/ovh/design-system/commit/a28c3ccf1a7e3bb4eaae109dd05243a0fa6f5b88))
* **themes:** export the aluminium dark theme ([43c40ad](https://github.com/ovh/design-system/commit/43c40ad87ae4e1baacf5c3da634db4b6d39d5dc6))
* **themes:** export the blue-jeans dark theme ([db6e33c](https://github.com/ovh/design-system/commit/db6e33cfb04e68682354a8355194210917409268))
* **themes:** rename the default font family to Source Sans 3 ([40aa864](https://github.com/ovh/design-system/commit/40aa864e948fa340ba8afc82dc4bef2cb3faccec))
* **themes:** replace the token surface with a semantic layer ([e81f8b8](https://github.com/ovh/design-system/commit/e81f8b827710c857c54205b659c514edacdbcd97)), closes [#1146](https://github.com/ovh/design-system/issues/1146)
* **themes:** ship each theme mode as one standalone stylesheet ([2741442](https://github.com/ovh/design-system/commit/2741442eae0d6bff0fb926efc00e2a67959fedd7))
* **toaster:** add toast.accent() and deprecate toast.primary() ([97ac042](https://github.com/ovh/design-system/commit/97ac0428db6dbf3985deaa7b8487a0ab837d9210))


### BREAKING CHANGES

* **themes:** the @ovhcloud/ods-themes/default export (the theme with its
fonts inlined as base64) is removed: load default/css with default/fonts or
./fonts-base64. The built files and the Sass sources moved in the package.
The JavaScript entry point (ODS_THEME, ODS_THEMES) is removed. See BC-31,
BC-32 and BC-33.
* **link:** a link with text is underlined at rest, and its hover
underline is 2px. Closest to 19.7.3, without the sweep, for every link:
:root { --ods-link-underline-thickness: 0; --ods-link-underline-thickness-hover: 1px; }.
* **ods-react:** Switch, SwitchItem, SWITCH_SIZE(S), their types, the
@ovhcloud/ods-react/switch entry point and the --ods-switch-* custom
properties are removed: use Tabs with the switch variant, ButtonGroup or
RadioGroup. Pagination and Toggle require children (PaginationPages,
ToggleControl), and renderTotalItemsLabel and withPageSizeSelector are
removed: use PaginationPageSizeSelector. position, gutter, sameWidth and
fitControlWidth are removed from Menu, Popover, Select and Tooltip: use
overlayConfig. uploadSuccessLabel is removed from FileUploadItem.
* **modal:** the Modal content draws --ods-semantic-shadow-overlay in
every theme, where 19.7.3 drew no shadow. Keep 19.7.3 with
[data-ods="modal-content"] { box-shadow: none; }.
* **badge:** --ods-badge-background-color-<status> and
--ods-badge-text-color-<status> (accent, critical, information, neutral,
success, warning) are removed. A 19.7.3 override maps to the -high name,
together with emphasis="high" on the Badge.
* **badge:** the Badge is wider in the default theme: its horizontal
padding goes from 4px to 8px (6px to 12px in lg).
* **themes:** the green and orange palette rungs 600 to 900 change
value, and --ods-semantic-color-content-on-success and
--ods-semantic-color-content-on-warning move from the 800 rung to 700.
* **themes, ods-react:** the Badge status custom properties paint the medium
emphasis, the tint moving to the -high names; the Badge and Message high
emphases get a border; the Query Filter tags are accent; the Link hover
keeps its rest color and reads --ods-link-text-color-hover; the v19
--ods-theme-input-text-color-checked migrates to
--ods-semantic-color-content-on-control-solid.
* **ods-react:** these mixins fail to compile on an unknown value instead
of emitting no color.
* **button:** ods-button-variant-default, -ghost and -outline become
ods-button-emphasis-high, -low and -medium, and
--ods-button-<property>-color-<status>[-hover|-active] becomes
-<status>-high, -<status>-ghost* becomes -<status>-low*, -<status>-outline*
becomes -<status>-medium*.
* **ods-react:** --ods-button-text-color-<status>-hover and -active,
--ods-button-border-color-<status>-ghost (with -hover and -active) and
--ods-tag-text-color-<status>-hover and -active are removed; they were
never read.
* **button:** the --ods-button-*-information*, --ods-button-*-success*
and --ods-button-*-warning* custom properties are removed, and the
ods-button-variant-default, -ghost and -outline mixins no longer accept
'information', 'success' or 'warning'.
* **ods-react:** the --ods-badge-*-primary*, --ods-card-*-primary,
--ods-message-*-primary-*, --ods-tag-*-primary* custom properties and
the 'primary' value of their Sass mixins are renamed accent; the
--ods-button-*-primary* ones and the 'primary' value of the
ods-button-variant-* mixins are renamed brand.
* **form-fields:** fields no longer stretch to their container nor shrink to their content by default; size a field through its root className or style. The Select and Combobox roots now always carry a CSS-module class and render as inline-block.
* **ods-react:** color is removed from Badge, Button, Card, Divider,
Message, ModalContent, Spinner and Tag, with the XXX_COLOR(S) and
XxxColor exports and toast.primary(): use status (primary becomes accent,
brand on Button), role="alertdialog" or --ods-spinner-color.
* **message:** the Message variant prop is removed, with MESSAGE_VARIANT,
MESSAGE_VARIANTS and MessageVariant: use emphasis (default becomes high,
light becomes medium). A Message without prop now renders as medium, and
the colors change in every emphasis. The ods-message-variant-* mixins are
renamed ods-message-emphasis-*, the --ods-message-* custom properties get
a -high, -medium or -low suffix, the medium border has its own custom
property and --ods-message-close-button-text-color-primary is removed.
* **button:** the Button variant prop is removed with BUTTON_VARIANT, BUTTON_VARIANTS and ButtonVariant: use emphasis (default -> high, outline -> medium, ghost -> low). A Button without emphasis now renders as medium (the v19 outline): set emphasis to high to keep the filled rendering.
* **table:** the Table variant prop is removed with TABLE_VARIANT, TABLE_VARIANTS and TableVariant. Replace variant="striped" with striped, and drop variant="default".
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
* **themes:** the default font family is renamed from 'Source Sans Pro' to
'Source Sans 3' in --ods-theme-font-family, --ods-font-family-default and the
@font-face rules, without alias. CSS or custom themes that write
'Source Sans Pro' explicitly must use var(--ods-theme-font-family) or
'Source Sans 3' instead.
* **docs:** replace the storybook package with the docs platform





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


# [19.7.3](https://ovh.github.io/design-system/v19.7.3/?path=/docs/design-system-changelog--page) (2026-06-16)
[compare](https://github.com/ovh/design-system/compare/v19.7.0...v19.7.3)

### Bug Fixes

* **chore:** ban barrel imports and lint dev.stories.tsx files ([4649530](https://github.com/ovh/design-system/commit/46495301e4dbd0320bd10d27f0e79e229af5d357))
* **ci:** rename script to avoid lerna conflicts ([b269141](https://github.com/ovh/design-system/commit/b26914185535fa1827cbfa60beee4714c8c3e089))
* **combobox:** allow controlled combobox to be cleared programmatically ([7fe0c17](https://github.com/ovh/design-system/commit/7fe0c17a2f29fe807663991d501b061f4555354e))
* **combobox:** allow selection clearing - e2e ([9ec797b](https://github.com/ovh/design-system/commit/9ec797beb96f1e8a1287f3c7646fb5cfc4dbd9e7))
* **datatable:** sticky-header z-index simpler fix ([8f581d0](https://github.com/ovh/design-system/commit/8f581d08647d6143bc8a710f4952f04b99977046))
* declare phantom @ovhcloud/ods-react deps and pin @types/react (phase 6) ([69f19f1](https://github.com/ovh/design-system/commit/69f19f1ac277b1e256a158547454451bc3cce5ee))
* jsDom/nodeJs browser definition handling ([56e02ab](https://github.com/ovh/design-system/commit/56e02abd3b54407820530302f3f92f0bea2f1188))


### Features

* **chore:** delete npmrc and fix docs ([97e8f47](https://github.com/ovh/design-system/commit/97e8f47cdc2097f045e6dd963c3247a015360571))
* **chore:** fix storybook builds ([1f4c9f6](https://github.com/ovh/design-system/commit/1f4c9f636791d8c5b3b4ebcd2246164166af9f91))
* **ci:** update dependencies ([c048d9d](https://github.com/ovh/design-system/commit/c048d9d8e6bbb814f16b55e69553939e4e59dacd))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


# [19.7.2](https://ovh.github.io/design-system/v19.7.2/?path=/docs/design-system-changelog--page) (2026-06-11)
[compare](https://github.com/ovh/design-system/compare/v19.7.0...v19.7.2)

### Bug Fixes

* **chore:** ban barrel imports and lint dev.stories.tsx files ([4649530](https://github.com/ovh/design-system/commit/46495301e4dbd0320bd10d27f0e79e229af5d357))
* declare phantom @ovhcloud/ods-react deps and pin @types/react (phase 6) ([69f19f1](https://github.com/ovh/design-system/commit/69f19f1ac277b1e256a158547454451bc3cce5ee))
* jsDom/nodeJs browser definition handling ([56e02ab](https://github.com/ovh/design-system/commit/56e02abd3b54407820530302f3f92f0bea2f1188))


### Features

* **chore:** delete npmrc and fix docs ([97e8f47](https://github.com/ovh/design-system/commit/97e8f47cdc2097f045e6dd963c3247a015360571))
* **chore:** fix storybook builds ([1f4c9f6](https://github.com/ovh/design-system/commit/1f4c9f636791d8c5b3b4ebcd2246164166af9f91))
* **ci:** update dependencies ([c048d9d](https://github.com/ovh/design-system/commit/c048d9d8e6bbb814f16b55e69553939e4e59dacd))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [19.7.1](https://ovh.github.io/design-system/v19.7.1/?path=/docs/design-system-changelog--page) (2026-05-05)
[compare](https://github.com/ovh/design-system/compare/v19.7.0...v19.7.1)

### Bug Fixes

* jsDom/nodeJs browser definition handling ([56e02ab](https://github.com/ovh/design-system/commit/56e02abd3b54407820530302f3f92f0bea2f1188))



[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [19.7.0](https://ovh.github.io/design-system/v19.7.0/?path=/docs/design-system-changelog--page) (2026-04-28)
[compare](https://github.com/ovh/design-system/compare/v19.7.0-alpha.0...v19.7.0)

**Note:** Version bump only for package ods







[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [19.7.0-alpha.0](https://ovh.github.io/design-system/v19.7.0-alpha.0/?path=/docs/design-system-changelog--page) (2026-03-30)
[compare](https://github.com/ovh/design-system/compare/v19.6.1...v19.7.0-alpha.0)

### Bug Fixes

* **dataTable:** add missing onColumnVisibilityChange on root component ([6a1bb81](https://github.com/ovh/design-system/commit/6a1bb812008ad70c5a9403df8a1cd7d9bd839a15))
* **fileThumbnail:** add more token to allow customization ([532e1f9](https://github.com/ovh/design-system/commit/532e1f959588ac97805994a9c9c440e311fa90c3))
* **fileThumbnail:** update stories ([5333a2e](https://github.com/ovh/design-system/commit/5333a2e2dc38db5f5bfa2d9ae79ef747bb5f207c))
* **llms:** update the /llms urls to match gh pages true urls ([79ec896](https://github.com/ovh/design-system/commit/79ec8969a978ba76a47658fd661ebe12adcf54e1))
* **meter:** prevent overflow in track container ([b3d5715](https://github.com/ovh/design-system/commit/b3d5715a23e55d8676eea81e0031710a75c4a862))
* **table:** prevent border issue on scroll for sticky header ([8697da5](https://github.com/ovh/design-system/commit/8697da5ac1b1bcb6b8175787102f7ac62f69c9c9))


### Features

* **avatar:** initiate component ([0035798](https://github.com/ovh/design-system/commit/00357988a5f3c06a8ec2fc28c6999f230424f05c))
* **components:** add compound file exports for reusable component patterns ([f2e9ac8](https://github.com/ovh/design-system/commit/f2e9ac840ebeb0550cced970f5cd6821d1951a2f))
* **components:** implement new compound component exports ([67fdc79](https://github.com/ovh/design-system/commit/67fdc796fd0a4ed4940a9fb12df04cc420e1bba7))
* **dataTable:** implement component ([9711cc4](https://github.com/ovh/design-system/commit/9711cc4cf965dab1663a6e2775b17891e4974178))
* **divider:** add orientation to handle vertical version ([28e37cb](https://github.com/ovh/design-system/commit/28e37cb4f4dc1612784c2b0c7f539e927ae0e036))
* **doc:** add accessibility brief on DataTable ([74bd1f0](https://github.com/ovh/design-system/commit/74bd1f01941c2fd2aac7c66c67e4c3e343d8cf02))
* **doc:** add DataTable functional documentation ([4a1e880](https://github.com/ovh/design-system/commit/4a1e880e47d58fd27045edd4238f29d299f4ecb8))
* **doc:** update import example in get started ([9e2c2aa](https://github.com/ovh/design-system/commit/9e2c2aad20e2d85097dab3145a8f4fd20df77318))
* **docs:** update theme, version selector and recipes from using popover to menu ([5f8b30b](https://github.com/ovh/design-system/commit/5f8b30b2d59d2f9e1f48622859b144d7fa2a9855))
* **fileThumbnail:** implement component ([0f7a5fa](https://github.com/ovh/design-system/commit/0f7a5fa27f73615162fee6d9cbbee331fe7d1673))
* **fileThumbnail:** toggle dismiss button ([69504f8](https://github.com/ovh/design-system/commit/69504f8b08eb7b4a510ea6119103721efe96479c))
* **fileThumbnail:** update technical doc ([8ba4555](https://github.com/ovh/design-system/commit/8ba4555513f84407992171327b7fa69aede8df53))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [19.6.1](https://ovh.github.io/design-system/v19.6.1/?path=/docs/design-system-changelog--page) (2026-03-04)
[compare](https://github.com/ovh/design-system/compare/v19.6.0...v19.6.1)

### Bug Fixes

* **combobox:** hide caret button from screen reader ([c9ac606](https://github.com/ovh/design-system/commit/c9ac60624f7229ccbc0baaaec1af110ec02afbcf))
* **fileUpload:** use accessible contrasted color for file size ([b5ffd5b](https://github.com/ovh/design-system/commit/b5ffd5b708a802144829efeb02da63fa72b7a333))


### Features

* **menu:** handle disabled state on MenuItem ([3f4e68e](https://github.com/ovh/design-system/commit/3f4e68e9e39762c022cda2a2fd0bc0a3bd4ffad4))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [19.6.0](https://ovh.github.io/design-system/v19.6.0/?path=/docs/design-system-changelog--page) (2026-02-27)
[compare](https://github.com/ovh/design-system/compare/v19.5.0...v19.6.0)

### Bug Fixes

* **accordion:** inherit only bottom border-radius on content ([23cf56a](https://github.com/ovh/design-system/commit/23cf56a66d9a9d7721636804e7e1381060bfdbbf))
* **cart:** display 0 quantity correctlty ([9e70af0](https://github.com/ovh/design-system/commit/9e70af0714ba7ab3e71374a79dae7686b1b24466))
* **combobox:** remove disable prop from items ([a44b0f3](https://github.com/ovh/design-system/commit/a44b0f395f1aa9aae612025480b8c98507243f9a))
* **doc:** display false attribute correctly on example previews ([facf3a9](https://github.com/ovh/design-system/commit/facf3a909cf41d1460dc24f2c418ebe6ac58264e))
* **doc:** put correct import on mixin usage example ([081f6ee](https://github.com/ovh/design-system/commit/081f6eecb7e7530eeb0401bbe2ae4332711ba254))
* **overlays:** inherit arrow tip background color from content ([aec46dc](https://github.com/ovh/design-system/commit/aec46dc888e0bffbcf2de6c56c8423fd5fdc016c))
* **recipe:** align dashboard-card actions ([2449ec2](https://github.com/ovh/design-system/commit/2449ec250e4758bf57a8770db33466035b64f375))


### Features

* **cart:** implement component ([5d92c38](https://github.com/ovh/design-system/commit/5d92c38ef99bf49fb04d59f1c7f77071a2efb55f))
* **combobox:** add caret on control ([98f43f2](https://github.com/ovh/design-system/commit/98f43f265b38f46efb9252f5bd24e99f5a20cc84))
* **doc:** add charts usage documentation ([6f4e745](https://github.com/ovh/design-system/commit/6f4e74548312b2cf79558f9ad5275dbfce5d6110))
* **doc:** add form guideline guide ([3410f73](https://github.com/ovh/design-system/commit/3410f73177ae748c6d7f11d61bc1d7acfc083a0b))
* **doc:** add mobile example for Cart ([27a3437](https://github.com/ovh/design-system/commit/27a3437cc1cbedaab1c2dd93d2bd8877d2f16dc6))
* **doc:** improve tag icon control on Demo page ([7e41430](https://github.com/ovh/design-system/commit/7e41430f54d198b1358ea363678169d711958a3c))
* **menu:** add position props, documentation updates, and style adjustments ([a3b8ca6](https://github.com/ovh/design-system/commit/a3b8ca634760ffb3906da54e7235c96b0c0c1adc))
* **menu:** add relative positioning to menu items and update documentation with ARIA link ([8bbb8a6](https://github.com/ovh/design-system/commit/8bbb8a66d3a9b4fb379c367849ac1193f1b98123))
* **menu:** better alignment for the ItemTrigger anatomy-tech image ([48b61fc](https://github.com/ovh/design-system/commit/48b61fcd8f97b73cc567e4c2452f7de1abc662de))
* **menu:** introduce new menu component with examples and Storybook integration ([1aea812](https://github.com/ovh/design-system/commit/1aea812f59ff346836401531c93447fda634a997))
* **menu:** update styles and documentation with anatomy visuals and figma links ([b0ed806](https://github.com/ovh/design-system/commit/b0ed806cd9252c06c77aa16506dca9c3d2cf203e))
* **recipes:** add tailwind implementation on DashboardCard ([2e78675](https://github.com/ovh/design-system/commit/2e78675ef02b9cfa11cc2b71c701d5f7636d3d51))
* **recipes:** implement DashboardCard ([9a9d133](https://github.com/ovh/design-system/commit/9a9d13356585db79aca8238a2dc8fd410e55d375))
* **tag:** add icon attribute ([c5ee951](https://github.com/ovh/design-system/commit/c5ee9514d26f80290fd3687323b96ab951c9639f))
* **themes:** add new icons & update existing ones to ods-icon font ([50888a4](https://github.com/ovh/design-system/commit/50888a493e959de0d2923e4b74bd475a8d3ee771))
* **toaster:** add slide-in and slide/fade-out animations ([a520034](https://github.com/ovh/design-system/commit/a520034af1388b6ba76667ada9fcfca49e4175be))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [19.5.0](https://ovh.github.io/design-system/v19.5.0/?path=/docs/design-system-changelog--page) (2026-01-30)
[compare](https://github.com/ovh/design-system/compare/v19.4.1...v19.5.0)

### Bug Fixes

* **config-tile:** move from media query to container query ([59f4380](https://github.com/ovh/design-system/commit/59f4380dcf13921dd9ce4d54cc376aee4f29de0c))
* **doc:** cancel correctly the editable value on uncontrolled ([b74b7b5](https://github.com/ovh/design-system/commit/b74b7b5ec39fdc00c8d49fb2d9efb9fdec9c2909))
* **recipes:** update feature-list, order-button and product-card ([38a67d1](https://github.com/ovh/design-system/commit/38a67d1f3a8bf56a50c4e5effb44815a23030344))


### Features

* **accordion:** add support for a configurable expand icon position ([e9c84e1](https://github.com/ovh/design-system/commit/e9c84e16aad6aca529d2bfe472ec7b0281328c3f))
* **accordion:** update styles to adjust border radius for open state ([51d446f](https://github.com/ovh/design-system/commit/51d446f37cde5df8c42c31f405cbdaa69d411983))
* **config-tile:** add selected state ([fd92c53](https://github.com/ovh/design-system/commit/fd92c53157a12043089a372f620f4d1e076c8e6d))
* **doc:** add roadmap page ([a9dae24](https://github.com/ovh/design-system/commit/a9dae24ae2b41c5e9d777dd19511d80ec86bfbaf))
* **editable:** implement component ([4eedfec](https://github.com/ovh/design-system/commit/4eedfec708bb5087e4460a0b547a9200a742f993))
* **editable:** update default a11y translations ([719ed35](https://github.com/ovh/design-system/commit/719ed353de401b9a0ec4b5082cd3838e6404a063))
* **email-field:** add sublabel support to form field label ([035113e](https://github.com/ovh/design-system/commit/035113ec2b70ef65aa005ab7e9310dc96a2fdada))
* **form-field:** add column gap support to form field label styles ([b29595c](https://github.com/ovh/design-system/commit/b29595cb157b354c5bd13869b708728225ef60ad))
* **form-field:** add FormFieldLabelAddon component and update related stories ([dc57f7e](https://github.com/ovh/design-system/commit/dc57f7ed8d4acdc9081a5169c5194447b0de761d))
* **form-field:** add sublabel to demo ([18c3743](https://github.com/ovh/design-system/commit/18c374395eb25a6455435008746ad1c2eca506f5))
* **form-field:** rename FormFieldLabelAddon to FormFieldLabelSubLabel ([adf1aee](https://github.com/ovh/design-system/commit/adf1aeed42c7e791ac5b4d5677e355c4c728317f))
* **modal:** add ModalHeader component to documentation ([c7cb6d4](https://github.com/ovh/design-system/commit/c7cb6d4eb5e696889edf83bee7b713744c12c30b))
* **modal:** expose modal header & deprecate color variants ([50e942e](https://github.com/ovh/design-system/commit/50e942e0036a4c80232993038a7ef1dce9e8da78))
* **overlays:** add positionerStyle attribute ([67851e1](https://github.com/ovh/design-system/commit/67851e1b6f4c8ba1868a8301518b36092e4134af))
* **recipes:** implement ConfigTile ([a8a6e80](https://github.com/ovh/design-system/commit/a8a6e802f93a0208c1b53d9d833e627965398a08))
* **recipes:** implement FeatureListProductCard ([c294329](https://github.com/ovh/design-system/commit/c294329531b404227fdbdb169916f793f1aee54d))
* **tag:** add multiline support and update styles for dynamic height ([ceee87f](https://github.com/ovh/design-system/commit/ceee87f613e82f59c3ee144660c16cb1e91053ab))
* **tag:** adjust padding variable for large size ([f63c018](https://github.com/ovh/design-system/commit/f63c01872220b8b213ac09801cc79fc8b0c88b48))
* **tile:** add box-shadow styles for hover and selected states ([c1cb633](https://github.com/ovh/design-system/commit/c1cb6335b4418c2b6070c4c968b9bb75295dee57))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [19.4.1](https://ovh.github.io/design-system/v19.4.1/?path=/docs/design-system-changelog--page) (2026-01-14)
[compare](https://github.com/ovh/design-system/compare/v19.4.0...v19.4.1)

### Bug Fixes

* **overlays:** prevent style override on Content to block closing ([684b626](https://github.com/ovh/design-system/commit/684b626ea9bef7c37c1033f647d7f2ce368c24a1))
* **range:** prevent thumb focus loop on dual range ([ef53ef8](https://github.com/ovh/design-system/commit/ef53ef88d7748cdbd5cf77f7a377a8c717378026))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [19.4.0](https://ovh.github.io/design-system/v19.4.0/?path=/docs/design-system-changelog--page) (2025-12-31)
[compare](https://github.com/ovh/design-system/compare/v19.3.0...v19.4.0)

### Bug Fixes

* **combobox:** prevent content close on scrollbar click ([7eea350](https://github.com/ovh/design-system/commit/7eea35006b1c4e8f30cd5fa5aef3d978ddecb87d))
* **combobox:** scroll option into view on highlight ([5213bcd](https://github.com/ovh/design-system/commit/5213bcda70d49039797d6521508fe5bb8fbcdb63))
* **components:** resolve lint:a11y issues ([1c66ea7](https://github.com/ovh/design-system/commit/1c66ea7bea91572d9e1afe11336f46347cfa0207))
* **media-product-card:** set card to neutral ([d1eeae2](https://github.com/ovh/design-system/commit/d1eeae2b8833b7833a2ce50f9410f90e3846d53e))
* **range:** prevent thumb focus when value is changed by external sources ([75d5689](https://github.com/ovh/design-system/commit/75d5689ca07cd335e63e24c77835fbc44ba93451))


### Features

* **app:** add lint:css global command ([5acb773](https://github.com/ovh/design-system/commit/5acb773c78a1cfdfd0ddebc62c131b21e7a12e52))
* **buttonGroup:** implement component ([8104e06](https://github.com/ovh/design-system/commit/8104e065c5ae020dd79317ad23940a65f969e12d))
* **doc:** add example of recipe doc page ([f1d8216](https://github.com/ovh/design-system/commit/f1d8216f1a22b2ab92ed3ee3afe8c335641d126b))
* **doc:** add helpers documentation page ([db6633c](https://github.com/ovh/design-system/commit/db6633c975433d0652f583168c1a9e0be8dcd196))
* **doc:** update recipe doc ([5c5916f](https://github.com/ovh/design-system/commit/5c5916fbc9a16d1dea59fcb7466c1c9fe5539a2b))
* **doc:** update Text doc ([adc3587](https://github.com/ovh/design-system/commit/adc3587744b6e4b3f1b6d3adb3529d57bf2cfac8))
* **icons:** add new set of icons ([d30e961](https://github.com/ovh/design-system/commit/d30e96132d31f366dc4892472d95bc2727effb2d))
* **kbd:** initiate component ([bfb50bb](https://github.com/ovh/design-system/commit/bfb50bbc7a18e3fe936510d77cb0c51bea3ac3a5))
* **ods-recipes:** add tags & types ([2221942](https://github.com/ovh/design-system/commit/222194229a16f227693a4621b94e419ae6a96ef6))
* **ods-recipes:** implement project ([dd7596a](https://github.com/ovh/design-system/commit/dd7596af99c354a25c0d5f15e9309bbf6ee8b6db))
* **order-button:** add transition ([ad0d21a](https://github.com/ovh/design-system/commit/ad0d21a33f1a38577f1246e044d5374c6f4baf98))
* **recipes:** add odsComponents list to json data ([922383e](https://github.com/ovh/design-system/commit/922383edd42dad94f2cbd5eeaa3bb2e96e744e92))
* **recipes:** add readme to each recipe ([ac5bd4d](https://github.com/ovh/design-system/commit/ac5bd4d3d3f0dd73257e2760c173d405da29e9cd))
* **recipes:** add some tailwind implementations & update structure ([2278755](https://github.com/ovh/design-system/commit/2278755578d0e7bbd656b0b5e73f77f158afc21c))
* **recipes:** divide into recipe card and add search ([925d603](https://github.com/ovh/design-system/commit/925d60390b3dcceec898a242b3c3d17b69a8d235))
* **recipes:** divide into recipe card and add search ([817f49b](https://github.com/ovh/design-system/commit/817f49b15eb65b7b28efdb4c23ee0534e158c89b))
* **recipes:** enhance search with tag filtering and dark mode styles ([0e8e0fb](https://github.com/ovh/design-system/commit/0e8e0fb7f55eba0fb7fc2ceb98c4e62d5452b148))
* **recipes:** implement EmailField ([5c7e857](https://github.com/ovh/design-system/commit/5c7e857a6f425c2c1216aea17520b5c3a8ea44e4))
* **recipes:** implement FeatureList ([fa96d5d](https://github.com/ovh/design-system/commit/fa96d5d723145a412230e6432af5cd99113d7623))
* **recipes:** implement MediaProductCard ([98d3e31](https://github.com/ovh/design-system/commit/98d3e3146833e5d8df2dfa94877be9bcf385b62a))
* **recipes:** implement OrderButton ([eb31922](https://github.com/ovh/design-system/commit/eb319221e1c0f90f38bf403e4bba0329e89aa184))
* **recipes:** implement Price ([9eac03f](https://github.com/ovh/design-system/commit/9eac03fe1430eacd5c5b205d3f121ef202a834f1))
* **recipes:** implement RangeInput ([afeb195](https://github.com/ovh/design-system/commit/afeb195100cf2dba529186d86182279f67426e12))
* **recipes:** implement StatusMessage ([e20645d](https://github.com/ovh/design-system/commit/e20645def7029b3014638c8cee2d7b8d6e862b45))
* **recipes:** implement StatusModal ([801d3ef](https://github.com/ovh/design-system/commit/801d3efa8095879996a7978538e74dbcd9be7e8c))
* **recipes:** update README with contibution information ([65bbe18](https://github.com/ovh/design-system/commit/65bbe1834c2331dd84244d8342eab5c93957e35e))
* **recipes:** update styles and improve dark mode support for inputs and buttons ([d3a726a](https://github.com/ovh/design-system/commit/d3a726acbf3fe912780866e91a2c4226a556fbd6))
* **scripts:** add recipe generator CLI & add tailwind integration to ods-recipes ([0272cf1](https://github.com/ovh/design-system/commit/0272cf12bc374ecdcba8f7dfcf267b8c53fefa9c))
* **storybook:** enhance LLM extraction logic to support attached-mdx pages and improve initialization handling ([29438ec](https://github.com/ovh/design-system/commit/29438ec407cfa8f3c5d46f066f319b54c8f06078))
* **tabs:** add switch variant & deprecate Switch ([cabdb68](https://github.com/ovh/design-system/commit/cabdb688fc1fdc6285ad1aa653e1a05a8c7df1a8))
* **text:** add as attribute ([3dbf3de](https://github.com/ovh/design-system/commit/3dbf3decd69dd6a398ca3334d68d2aab1243884f))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [19.3.0](https://ovh.github.io/design-system/v19.3.0/?path=/docs/design-system-changelog--page) (2025-11-26)
[compare](https://github.com/ovh/design-system/compare/v19.2.1...v19.3.0)

### Bug Fixes

* **combobox:** ensure blur when moving to a different combobox ([a55b63d](https://github.com/ovh/design-system/commit/a55b63d3d63e6e9be91a416bef7786753ae724c8))
* **combobox:** reflect external value changes ([828199e](https://github.com/ovh/design-system/commit/828199e1ed6b43bf31e2047252fb484c2b548889))
* **datepicker:** manage null value when controlled ([fb42146](https://github.com/ovh/design-system/commit/fb42146a8805aa990020882713e606397afcb661))
* **doc:** add origin to relative path to make CI deployment works ([3a9b43e](https://github.com/ovh/design-system/commit/3a9b43edd393d3da18ecfa562c49b2e4a4476da6))
* **doc:** commit llm files & fix links ([b1c8e89](https://github.com/ovh/design-system/commit/b1c8e89ffbc3f9ef4b1f3441c7c8b89daa8808da))
* **doc:** escape term on icon search engine ([f1770c9](https://github.com/ovh/design-system/commit/f1770c9f507b5720c37e052ce950363f0647aef2))
* **doc:** replace wrong canvas on text tech page ([dc9ecc8](https://github.com/ovh/design-system/commit/dc9ecc8563893ac9846eeaf57c0f12ca774e8780))
* **doc:** reset theme for theme generator & isolate Table ([36fbdc8](https://github.com/ovh/design-system/commit/36fbdc8988434bf8e4f777d45fb05aa906d7d67e))
* **icon:** update e2e test to prevent random failure on CI ([e35e15c](https://github.com/ovh/design-system/commit/e35e15c903ef3057fa436b59635adb8f945876a6))
* **link:** prevent underline on hover when disabled ([53bbd41](https://github.com/ovh/design-system/commit/53bbd41558e633ab555f666841fce9dc496cd1be))
* **table:** remove min-width on mobile view ([cdf4d02](https://github.com/ovh/design-system/commit/cdf4d022739d967d37346c607625b9cbd999eb13))
* **tabs:** ensure role is applied on tab container ([9c5bcfc](https://github.com/ovh/design-system/commit/9c5bcfc2dcff87c8aea0d9be0d5c1e77e2bb3d62))
* **theme-generator:** update design tokens for a better use ([5440285](https://github.com/ovh/design-system/commit/54402851419979ef5bcab4978176cade86013854))


### Features

* **code:** add highlighter attribute ([663d6f1](https://github.com/ovh/design-system/commit/663d6f1166da6d16370dedd663e91836afa82e36))
* **divider:** deprecate color attribute & update doc with badge ([5ee000e](https://github.com/ovh/design-system/commit/5ee000e0f4170014f65cccd9c9d19db2fbe99697))
* **doc:** add css variables on component tech page ([82228ea](https://github.com/ovh/design-system/commit/82228ea53c80426ba53d905d2b34a3079c2de830))
* **doc:** add margin & width token preview ([6848e4b](https://github.com/ovh/design-system/commit/6848e4ba3cad63c53f64c28e45eb30124297b069))
* **doc:** add theme generator tool ([8190bab](https://github.com/ovh/design-system/commit/8190bab2b083b411a779fa9e3c64143d228a989a))
* **doc:** update design tokens page ([1f1290e](https://github.com/ovh/design-system/commit/1f1290e07d62a0296b0fc692765d0d1efe2c3fc1))
* **doc:** update toaster overview example with counter ([f662082](https://github.com/ovh/design-system/commit/f6620824b94536c3f5c8c0a7f03c1ecfb89235b2))
* **storybook:** add dark mode ([67f66b5](https://github.com/ovh/design-system/commit/67f66b59af7504513eb97a0f54d44635d21a0783))
* **storybook:** add LLM documentation generation and Storybook integration ([effbcbc](https://github.com/ovh/design-system/commit/effbcbc22385017e9cb892a55811998905de392d))
* **storybook:** update dark mode colors for storybook ([519ec81](https://github.com/ovh/design-system/commit/519ec811a65bb111634df501a6d9e7b92e0c0273))
* **style:** update style to use design tokens ([661df0e](https://github.com/ovh/design-system/commit/661df0e6561be4d08bd68e62d9468c2cb9cbf580))
* **tabs:** fix lint ([096f084](https://github.com/ovh/design-system/commit/096f08452c31d409b1e7c45af0dc6610c8f667d5))
* **tabs:** uses manual scroll instead of scrollIntoView to handle horizontal scroll only ([43c93c3](https://github.com/ovh/design-system/commit/43c93c39c60f5cc8fba289a64a6254820d1c0f5c))
* **text:** add disabled attribute ([78b8b49](https://github.com/ovh/design-system/commit/78b8b495dbdb072522cd6b3ef62871664f0ad6b0))
* **text:** add support for "small" preset with styling and documentation ([fb18f58](https://github.com/ovh/design-system/commit/fb18f58e5d88a1f9888b2e188369d6864441220e))
* **theme-generator:** add ThemeGeneratorInput component and enhance token categorization ([812155f](https://github.com/ovh/design-system/commit/812155f86747d31e9682f43d2547f91ad25d6c41))
* **toaster:** implement component ([5eabfb4](https://github.com/ovh/design-system/commit/5eabfb4eaacb7581a7b2901ce5b443e89c163d7a))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [19.2.1](https://ovh.github.io/design-system/v19.2.1/?path=/docs/design-system-changelog--page) (2025-10-15)
[compare](https://github.com/ovh/design-system/compare/v19.2.0...v19.2.1)

### Bug Fixes

* **button:** use correct border-radius for sm size ([e3809b0](https://github.com/ovh/design-system/commit/e3809b03d2d53eddb7b1763558b4748ceadeadf4))
* **tabs:** ensure container take the whole space with a visible border bottom ([8d7a1a5](https://github.com/ovh/design-system/commit/8d7a1a58d783a980a0dc884f730eab02600e50fc))


### Features

* **combobox:** add custom filter attribute ([ccd2d84](https://github.com/ovh/design-system/commit/ccd2d84273eae39417c21167dd1fef1a908180bb))
* **doc:** remove ToC on changelog page ([cc58fc3](https://github.com/ovh/design-system/commit/cc58fc35b27f30e89796e729c27859379f1c82af))
* **doc:** update FAQ with custom as component forwardRef ([ab0b4d3](https://github.com/ovh/design-system/commit/ab0b4d3d19a6339ebbca5ddc6189a624bbbe855d))
* **input:** add hover & focus state styling for border color ([f4af1ca](https://github.com/ovh/design-system/commit/f4af1cad9cf5266f3163f8c3c0b4560ba6c0f9db))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [19.2.0](https://ovh.github.io/design-system/v19.2.0/?path=/docs/design-system-changelog--page) (2025-10-09)
[compare](https://github.com/ovh/design-system/compare/v19.1.0...v19.2.0)

### Bug Fixes

* **build:** prevent declaration file not being generated ([b053f9a](https://github.com/ovh/design-system/commit/b053f9afb3a4793850fdc58d018bb93215b9cbf9))
* **combobox:** add missing a11y params && update documentation ([466fa9b](https://github.com/ovh/design-system/commit/466fa9b8cc9c969c3fc79c344a65e75dfd103707))
* **combobox:** init correctly group items with default value(s) ([6139b69](https://github.com/ovh/design-system/commit/6139b69129cfcec07481432649d65cecb05069ff))
* **combobox:** prevent clearable to reset input value ([1bd460f](https://github.com/ovh/design-system/commit/1bd460fc183c6de4a30662001cbf65f37055e49c))
* **combobox:** reset control to empty on blur if no selection ([1badc76](https://github.com/ovh/design-system/commit/1badc76abb43555f01124f3cc608b60eb960429b))
* **datepicker:** use custom input to manage value as expected ([f0f46a8](https://github.com/ovh/design-system/commit/f0f46a8f26b44746d88e6b0d836adcef7bc4e389))
* **doc:** add meter to gallery ([e00ad84](https://github.com/ovh/design-system/commit/e00ad84800568d231c6a6a31d837a933e0d087af))
* **doc:** hide persistent monaco editor outline ([3099c8a](https://github.com/ovh/design-system/commit/3099c8afdacee72ef42d4479043bdf85d6e44fad))
* **doc:** update popover demo controls & examples ([dee2489](https://github.com/ovh/design-system/commit/dee24898044948d644341c906fd655534ee03064))
* **icon:** fix inverted name ([ffcdb79](https://github.com/ovh/design-system/commit/ffcdb7919984b292bcef15f03967a055ce9c6165))
* **input:** enforce clearable display on initial render when a value is set ([705c1d3](https://github.com/ovh/design-system/commit/705c1d3607fe895dc239b1be226b0b1fa8745bcd))
* **input:** update hasValue based on value prop change ([f26cb2d](https://github.com/ovh/design-system/commit/f26cb2da1bf0146017978fb39878e3cb26003807))
* **quantity:** use correct id on subcomponent input ([6816333](https://github.com/ovh/design-system/commit/6816333f8062d6b26f9f55d4ecb03329d0b81d6a))
* **range:** prevent negative horizontal paddings ([62e7a2c](https://github.com/ovh/design-system/commit/62e7a2ca726f030540b742f9646d5b7f1286f6e7))
* **range:** update ticks position computation to match thumb size ([b3f237e](https://github.com/ovh/design-system/commit/b3f237eb98e83cce6769848b4642801bf14dd7c9))


### Features

* **combobox:** reset input value to selection on blur ([9f6c748](https://github.com/ovh/design-system/commit/9f6c748798bb9021764cc8900e8ee56e48400c81))
* **doc:** add badges on sidebar ([63fa238](https://github.com/ovh/design-system/commit/63fa238a26df5b19f2123a8d205a038da9ecfbda))
* **doc:** add code sandbox ([acdb151](https://github.com/ovh/design-system/commit/acdb15176e3385d7b3d9b167db8c43ba2ce94f27))
* **doc:** add code sandbox link on each examples ([5c0f980](https://github.com/ovh/design-system/commit/5c0f980db479c7352ad44cfb75329353756f8a1d))
* **doc:** add new tag on newly added components ([5b84002](https://github.com/ovh/design-system/commit/5b8400255a8b5cf49ba028671fac6dfc23a5e293))
* **doc:** format code before display in code sandbox ([362661f](https://github.com/ovh/design-system/commit/362661fb7fa20dd1927e657064fca433d2e82378))
* **fonts:** new default way to load fonts (2 extra exports + fonts) ([f9ed13f](https://github.com/ovh/design-system/commit/f9ed13f597a78c4ef3cfd4dd8e2994901afe6a43))
* **icon:** add new icons & aliases, fix bbox warning ([552ebe1](https://github.com/ovh/design-system/commit/552ebe15b0f8b395ffb305f9b88b96f62f056972))
* **meter:** implement component ([54fa446](https://github.com/ovh/design-system/commit/54fa446d7565fce078d6b788a1366c35d9365494))
* **packages:** bump to ark 5.25.1 ([bbe98cc](https://github.com/ovh/design-system/commit/bbe98cc5cc5e20322495c1e7e3fceccc5582ded1))
* **popover:** add autoFocus, sameWidth and triggerId attributes ([00ccfcf](https://github.com/ovh/design-system/commit/00ccfcf35bb7107cbb54fe8e4faba96a608d975c))
* **popover:** add gutter attribute ([40ec4a7](https://github.com/ovh/design-system/commit/40ec4a75184a363c320c6af3cbf9dbc603d09aaf))
* **popover:** add onPositionChange attribute ([b39f3e1](https://github.com/ovh/design-system/commit/b39f3e1381e661f86ff2926d19db733b4466eb3d))
* **range:** add custom ticks & correct rect size ([8aff937](https://github.com/ovh/design-system/commit/8aff9371d417647d169d7f6f06c650a479e3e35d))
* **tabs:** add arrows display option ([eb701e9](https://github.com/ovh/design-system/commit/eb701e9eec4237a2f4cae05250c46849f4576aa5))
* **tabs:** add transition on arrow gradients ([fa19246](https://github.com/ovh/design-system/commit/fa1924629761812ac21e2ef16037b2ba1d06b849))
* **tabs:** move withArrows to root context & add tab scroll on focus ([335470a](https://github.com/ovh/design-system/commit/335470a5676543a60d4faf88487863e5d4894edf))
* **tabs:** update scroll buttons state on resize ([9b6e4da](https://github.com/ovh/design-system/commit/9b6e4dae4421f3a3c73f5e3d142a5cf86cd53d17))
* **theme:** expose variable font file & normalizer ([10c56cf](https://github.com/ovh/design-system/commit/10c56cfa2da49e473dd78b967513ba7fbe7b7d26))
* **themes:** export design tokens as JSON ([18a2f7d](https://github.com/ovh/design-system/commit/18a2f7d7166b32aa58a79df415c556f166e17179))
* **tree-view:** enhance structure, improve typings, and update styles and documentation ([c114f01](https://github.com/ovh/design-system/commit/c114f01d2302192af3a5df7c748a7a0959c2a91f))
* **tree-view:** implement component ([0953645](https://github.com/ovh/design-system/commit/09536458912880e3332b6f1066d54290f91edae3))
* **tree-view:** remove redundant name property and update related implementation and tests ([db3feeb](https://github.com/ovh/design-system/commit/db3feeb3519eaefda502a837e3cc342f03f920c5))
* **tree-view:** remove redundant name property and update related implementation and tests ([7e02f6b](https://github.com/ovh/design-system/commit/7e02f6b60051f42eee4a1545b2610e3b76b606d5))
* **tree-view:** update typings, enhance callback details, and simplify stories ([7c2d979](https://github.com/ovh/design-system/commit/7c2d97930d2c9b3e1dc25998352e0f0a93132339))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [19.1.0](https://ovh.github.io/design-system/v19.1.0/?path=/docs/design-system-changelog--page) (2025-08-08)
[compare](https://github.com/ovh/design-system/compare/v19.0.1...v19.1.0)

### Bug Fixes

* **a11y:** apply axe-core violation fixes ([38bc9a6](https://github.com/ovh/design-system/commit/38bc9a6acc3f5eef08ab9be4d0a3c76b6a35fb28))
* **breadcrumb:** adjust id generation and remove unnecessary dependency in effect ([299eb81](https://github.com/ovh/design-system/commit/299eb819a43cfcfe51d14506c34c542130773bbf))
* **breadcrumb:** update aria-controls prop for improved a11y in BreadcrumbEllipsis component ([ce29163](https://github.com/ovh/design-system/commit/ce291634cbf14ca8e6848402de5170393a2cde76))
* **checkbox:** ensure chekcbox size is actually 16px ([a8d040f](https://github.com/ovh/design-system/commit/a8d040f916a143fda7d1925780dab36517f9b42b))
* **checkbox:** move hidden input under control to avoid parent aria-hidden ([2b4e955](https://github.com/ovh/design-system/commit/2b4e955448815ecee31a279ba58eb24738ef74a9))
* **clipboard:** enforce default aria-label on trigger ([a5a2576](https://github.com/ovh/design-system/commit/a5a2576b6d90e008335b2ae48cb86deb52f65454))
* **combobox:** focus input on form field click ([cd83dab](https://github.com/ovh/design-system/commit/cd83dab2905cfc2d72d2b09e942408ecaf70c08d))
* **doc:** exclude unwanted props from demo controls ([19414d6](https://github.com/ovh/design-system/commit/19414d60bf650507aeb4427381dc746fbcbed781))
* **doc:** normalize & fix toggle accessibility stories ([4608607](https://github.com/ovh/design-system/commit/4608607c8cda13eb2acd1698dd61ab645e78c7d8))
* **doc:** prevent version file generation error on Windows ([8cb09d0](https://github.com/ovh/design-system/commit/8cb09d0d7437b54c8fc39361bfbdb2df2f27f0b8))
* **doc:** set correct radio-group github link ([086683b](https://github.com/ovh/design-system/commit/086683bb860a3fa8cdbc89f889546f99edd99c3f))
* **doc:** update message with container examples for roles ([37cb947](https://github.com/ovh/design-system/commit/37cb9476785ba618c70743bdba2215822381be0c))
* **doc:** update typo on link tech page ([df0b718](https://github.com/ovh/design-system/commit/df0b7183a134dbbd43cc53606d90b7784626fbb9))
* **doc:** use correct github link on each components ([ad86e3c](https://github.com/ovh/design-system/commit/ad86e3c7c981d5ccb3383f06411c0e0decf9857a))
* **doc:** use correct modal story on accesibility guide ([4f9452c](https://github.com/ovh/design-system/commit/4f9452c5c5b0be97fe9b07b6f52009c74471390a))
* **file-upload:** fix the fileupload id behavior ([4f6502e](https://github.com/ovh/design-system/commit/4f6502ec7a9fc68e8b995ec9efd4abe61d61d4e6))
* **fileUpload:** prevent form field label to break trigger button ([392a55a](https://github.com/ovh/design-system/commit/392a55a7d74c3dcfb81111cd73c5a4ee5f3f7e2e))
* **i18n:** move i18n to root components & normalize contexts ([5bf41ab](https://github.com/ovh/design-system/commit/5bf41abad9bb0ac9909a01f74561f17cada84950))
* **input:** enforce default id & remove unused attr & filter demo doc ([5b62169](https://github.com/ovh/design-system/commit/5b62169865a5c0499022867236a7e73334cf5cf0))
* **ods-react:** revert to ark 5.12.0 ([d67786a](https://github.com/ovh/design-system/commit/d67786a46a3e34191f52d90069721938013664fa))
* **overlays:** prevent positionning issue if an id is set on popover/tooltip trigger ([6e51305](https://github.com/ovh/design-system/commit/6e51305476518571f5f0296dc1a0a53bc23e2cdf))
* **phone-number:** add missing country codes ([4847ded](https://github.com/ovh/design-system/commit/4847ded0e610e1f7d33a14b3742ea5fce96a8221))
* **progressBar:** enforce full width style ([ee46457](https://github.com/ovh/design-system/commit/ee46457b4a275306c593f6c6e0173be825e03e31))
* **radioGroup:** add aria-invalid on invalid radio ([2bd841c](https://github.com/ovh/design-system/commit/2bd841c9a21bb04427c2efc50578a6127d59f3f2))
* **scripts:** remove unsupported Windows character from custom filename ([1e66cac](https://github.com/ovh/design-system/commit/1e66cac603c3c0ad5f47ce967f4cd15e991d08e0))
* **select:** enforce aria-labelledby when in FormField context ([6fe2d1d](https://github.com/ovh/design-system/commit/6fe2d1d2fe4d8b570ef5aa653502748a1cd1c232))
* **toggle:** prevent labels to change the component height ([c5e091c](https://github.com/ovh/design-system/commit/c5e091c84518ca08bf2ed84757c148cf7cca1394))


### Features

* **a11y:** prevent ark auto-generated aria elements to be set by default when not used ([3e1a896](https://github.com/ovh/design-system/commit/3e1a896be656194f51cc87b2433bab3b3e385ab4))
* **badge:** add accessibility examples and guidelines in doc ([d93461e](https://github.com/ovh/design-system/commit/d93461e3a7afd3520683f6790110f7d2dad0afef))
* **badge:** badge with tooltip focusable in the example ([04bf74b](https://github.com/ovh/design-system/commit/04bf74bf47cedf3add33c32592467a7760ab8859))
* **breadcrumb:** add autoFocus prop for improved keyboard navigation ([bfb2c89](https://github.com/ovh/design-system/commit/bfb2c89276486798a45e6c9630c9b1c464b8996f))
* **breadcrumb:** improve component's accessibility & adding ellipsis label translation ([5e018aa](https://github.com/ovh/design-system/commit/5e018aab214a8a89bc92ad9ca671346725f01acc))
* **button:** improve button contrast for accessibility ([0dff7c0](https://github.com/ovh/design-system/commit/0dff7c00e096fd97b6060aaf9ad517a5d0afdabd))
* **card:** add accessibility examples and guidelines in doc ([6591128](https://github.com/ovh/design-system/commit/6591128e8b828cfe1a2830e86f2ec68e2c6205cf))
* **checkbox:** add indeterminate a11y & controlled and uncontrolled indeterminate examples ([8851a87](https://github.com/ovh/design-system/commit/8851a87316088c4251b9badc3e17e6a83a2e4d24))
* **checkbox:** add vertical spacing on group ([e19ca34](https://github.com/ovh/design-system/commit/e19ca3448839901a31bc2b698ca43775581dbb9e))
* **code:** add role group if copy button is set ([d6ebcb6](https://github.com/ovh/design-system/commit/d6ebcb62eac36a4d7301adfb1199b4518e1ab576))
* **combobox:** add customRendererData generic prop to items ([6cac4b5](https://github.com/ovh/design-system/commit/6cac4b554d4c02eeaf63a88d01e6fa8ffa5501f2))
* **datepicker:** improve accessibility with aria attributes and documentation ([541e611](https://github.com/ovh/design-system/commit/541e611e6f4fc15d6b0076d8bf32721d0d4c8cc9))
* **doc:** add a11y doc for components with no integration examples ([1770bf6](https://github.com/ovh/design-system/commit/1770bf6e4763b16f4e256b97faf0991e9a802f13))
* **doc:** add a11y switch documentation ([6808663](https://github.com/ovh/design-system/commit/6808663c2b141e6fc58ff1bc5b2d3673f4316659))
* **doc:** add accessibility info for message component ([027324d](https://github.com/ovh/design-system/commit/027324dc147035299af01bf3e3d33d44a5d915a0))
* **doc:** add caption example on medium doc page ([399d606](https://github.com/ovh/design-system/commit/399d606efe19bfd477fd25aca5c685bc3bf1329e))
* **doc:** add FAQ about popover/tooltip fragment ([7d63029](https://github.com/ovh/design-system/commit/7d63029d2602163bdbc37951276cdf4814194a9e))
* **doc:** add form guide link on form field examples ([53c2a9a](https://github.com/ovh/design-system/commit/53c2a9ab623e309816bfc31719f5f1b27ce001da))
* **doc:** add ods global accessibility page with examples ([aeb022f](https://github.com/ovh/design-system/commit/aeb022fbe51a2953efd4497eac5bd84dd7c7ee48))
* **doc:** add previous major version link on document page ([a297e5f](https://github.com/ovh/design-system/commit/a297e5f91e314d07c255599ef54111631d8f018b))
* **doc:** add react router link integration example ([a462509](https://github.com/ovh/design-system/commit/a4625099ee40389383a96896a488fcd44d423ec5))
* **doc:** add textarea acessibility information ([2d2bd88](https://github.com/ovh/design-system/commit/2d2bd8827acb7de6bdcc0347fcacad560de6ab3f))
* **doc:** improve a11y global doc & add missing tags: ['!dev'] ([86c3543](https://github.com/ovh/design-system/commit/86c3543252b2ffb9dfe0cb48d1ca6133e867ac91))
* **doc:** update FAQ with browser support ([d7ae290](https://github.com/ovh/design-system/commit/d7ae290579db876a7c2f2eeb571d0070284e77ce))
* **doc:** update toggle tech anatomy ([f79254c](https://github.com/ovh/design-system/commit/f79254c56d5598eb40d821ffdc9adaa8633b955c))
* **doc:** update with vertical spacing best practices ([12715ca](https://github.com/ovh/design-system/commit/12715ca5036cda19065f63c241d49cb0c6cfe0f3))
* **examples:** add accessibility-test app ([7a388cc](https://github.com/ovh/design-system/commit/7a388cc43ea63cbadcd27279c590864304fc47d7))
* **examples:** add lighthouse run on accessibility-test app ([eca9810](https://github.com/ovh/design-system/commit/eca9810d1d9907a92749af03ade945a48f5d7b28))
* **fileUpload:** add i18n, locale props + a11y doc ([885b971](https://github.com/ovh/design-system/commit/885b971ab3166e5bda93f6acde7ecf5493a05bca))
* **i18n:** add i18n hook & apply on message ([027c342](https://github.com/ovh/design-system/commit/027c342660c7c7edc2ed8bfac8160b61c50824a7))
* **i18n:** allow partial object ([b11cebe](https://github.com/ovh/design-system/commit/b11cebef6bbbc6d45490e04bf63958510895d4b5))
* **input:** add InputActions component with support for loading, clear, search, and mask actions ([c7380ec](https://github.com/ovh/design-system/commit/c7380eccb8d849443de33e13b36e7031e493e720))
* **inputs:** add i18n prop to override Input accessibility translations ([9d71c4a](https://github.com/ovh/design-system/commit/9d71c4af451ef8dca805b6392f65517013b57228))
* **link:** enhance hover and focus styles with underline animation ([abb71f7](https://github.com/ovh/design-system/commit/abb71f77f58bcc1e0da74ddbb662568e8c495136))
* **link:** improve accessibility with new props and examples in documentation ([a7e9030](https://github.com/ovh/design-system/commit/a7e9030b786a56448d95ccfe2cf8335b1636321a))
* **modal:** add i18n, locale and initialFocusedElement props + a11y doc ([4f2e60b](https://github.com/ovh/design-system/commit/4f2e60b2670dabc9b36d4282729be0493a6b7261))
* **modal:** rework modal button class to follow BEM ([22398ed](https://github.com/ovh/design-system/commit/22398edd5c621251c238d313ff6f396684cbf675))
* **ods-react:** add data-ods attribute on exposed components ([ecb5905](https://github.com/ovh/design-system/commit/ecb5905e9ffe0081c627c595f000bc5f813de86b))
* **ods-react:** add react hook lint & fix issues ([d5b6676](https://github.com/ovh/design-system/commit/d5b667633198a98641959b206df60ef5bac38a7f))
* **ods-react:** bump ark to 5.17.0 ([caa17a5](https://github.com/ovh/design-system/commit/caa17a561e31cfdddebe942092be1bbb1a2d4c45))
* **ods-react:** bump ark to 5.18.1 ([ace9099](https://github.com/ovh/design-system/commit/ace909949178a735aa1a74d477fe93832d5113d0))
* **ods-react:** bump ark to 5.18.2 ([2c8e759](https://github.com/ovh/design-system/commit/2c8e759551585b203bfbfbc15ad0796d341df8c6))
* **pagination:** add a11y changes and documentation ([58bef9a](https://github.com/ovh/design-system/commit/58bef9a06bf8d3d8a2612eb1979e5fd3befaef1d))
* **pagination:** add labelled by text on select control ([b780660](https://github.com/ovh/design-system/commit/b7806602f56428c6e4234f53688637a0668818e9))
* **password:** add a11y changes and documentation ([c899eb8](https://github.com/ovh/design-system/commit/c899eb8aecfc44f289fed05c2f1bf650bfa686b0))
* **phoneNumber:** add a11y changes and documentation ([d3fe1a5](https://github.com/ovh/design-system/commit/d3fe1a5cba06b50094b737d9b4d8d4eb1bf1114f))
* **popover:** add className support and focus-visible styles to PopoverTrigger ([c705021](https://github.com/ovh/design-system/commit/c7050211d2784c8c1a7d86c636420b283d7361cc))
* **popover:** update stories to fix aria attributes and improve consistency ([5b71b97](https://github.com/ovh/design-system/commit/5b71b9773c15aaf481cff44e2bb9400b3a95f8cf))
* **progress:** add external link in doc for aria attribute ([06cdc06](https://github.com/ovh/design-system/commit/06cdc06d0a187dbabc4814a83fdc08cd16e9133a))
* **progress:** improve accessibility & add example in documentation ([64cbc2a](https://github.com/ovh/design-system/commit/64cbc2ade0654bcf944b8d3d8db733ed29da4a93))
* **quantity:** add a11y changes and documentation ([04e0511](https://github.com/ovh/design-system/commit/04e05112421cf4f9ab22db283790a7e4ef874d7a))
* **range:** improve accessibility with roles, labels, and examples ([5b9b774](https://github.com/ovh/design-system/commit/5b9b77431644f4a7a266a26811853dddefd113b2))
* **range:** update accessibility documentation with improved examples and external links ([74b8734](https://github.com/ovh/design-system/commit/74b873496f1ca1e6f13867dd9353e9b82e800412))
* **range:** update accessibility documentation with revised labels and examples ([6567314](https://github.com/ovh/design-system/commit/656731457cad6b033bb508dd35e55612648482db))
* **select:** add a11y changes and documentation ([72c126c](https://github.com/ovh/design-system/commit/72c126cce3645d2cd02ad5da8831f47e6cd52d40))
* **select:** allow generic types for items custom data ([b47ece0](https://github.com/ovh/design-system/commit/b47ece01ac62a7a17b14e7f81ae6b2e3b55e5900))
* **skeleton:** improve accessibility & add examples in documentation ([5ad2904](https://github.com/ovh/design-system/commit/5ad29044eeb363306dc6f17aadf77279562acc76))
* **skeleton:** move aria-hidden before props spread for better override flexibility ([726f0a9](https://github.com/ovh/design-system/commit/726f0a97b83f3fafd4fe26f21a0f4cecfa90e8d8))
* **table:** add accessibility guidelines in doc ([f14a87c](https://github.com/ovh/design-system/commit/f14a87c8b30eb529e5307fc6f16d064969996a16))
* **timepicker:** add a11y changes and documentation ([88f0561](https://github.com/ovh/design-system/commit/88f0561ffb6e8a72329be67a55db5e563790dec7))
* **toggle:** add ToggleControl and ToggleLabel ([9e37120](https://github.com/ovh/design-system/commit/9e37120f73aa071b966e6ee657f1f3a2ca5247ae))
* **toggle:** improve accessibility & add examples in documentation ([8a0c708](https://github.com/ovh/design-system/commit/8a0c7089ff796f5e035c2c73e1e856d17f99e251))
* **tokens:** add a class to the modal button ([c9d3336](https://github.com/ovh/design-system/commit/c9d33362e669fc7d74ea4b64d2369e0f8c1e22ab))
* **tokens:** add new design tokens and update message bg-color for better contrast ([ae6360d](https://github.com/ovh/design-system/commit/ae6360d38c2c5b0dbc64cc9ba7586814370913e7))
* **tokens:** update primary close button color & modal bg-color ([89fcf8d](https://github.com/ovh/design-system/commit/89fcf8d1306e3d6d7c25207802973e6c2baedccf))
* **tooltip:** enhance accessibility documentation and add related examples ([83b1d65](https://github.com/ovh/design-system/commit/83b1d657c97cdb06c8820151e3eadc6dff6fe8bc))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [19.0.1](https://ovh.github.io/design-system/v19.0.1/?path=/docs/design-system-changelog--page) (2025-06-30)
[compare](https://github.com/ovh/design-system/compare/v19.0.0...v19.0.1)

### Features

* **pagination:** add handler on page size change ([6905a0f](https://github.com/ovh/design-system/commit/6905a0f322c70798765b42737e9cdfee13871a07))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [19.0.0](https://ovh.github.io/design-system/v19.0.0/?path=/docs/design-system-changelog--page) (2025-06-30)
[compare](https://github.com/ovh/design-system/compare/v18.6.3...v19.0.0)

### Bug Fixes

* **breadcrumb:** enforce ellipsis button type to be button ([29cc11e](https://github.com/ovh/design-system/commit/29cc11ef9720bc09c97403f520a2517a52362cb9))
* **breadcrumb:** prevent line height change on expand ([e96a26d](https://github.com/ovh/design-system/commit/e96a26db08358a8c0813ad10d69de5db98506349))
* **build:** update config to fix tree-shaking for webpack ([5015486](https://github.com/ovh/design-system/commit/5015486e7b25e62be9d0e0ef9ca2b6d99443e5e3))
* **card:** expose constants & update doc ([d57c778](https://github.com/ovh/design-system/commit/d57c7788312c8b53f77966909b80118142cb04f8))
* **checkbox:** align icon correctly & remove problematic control from doc ([742fa94](https://github.com/ovh/design-system/commit/742fa94b2c6f75412edf4edfa06adf19d419f3a0))
* **combobox:** enforce input height ([92e38bd](https://github.com/ovh/design-system/commit/92e38bdb8887b8801d04bc23637c1a45c327b28c))
* **combobox:** force combobox clear on input clear ([a80a0a1](https://github.com/ovh/design-system/commit/a80a0a1fe1ad8351bbbe07882ccc186138b91eea))
* **combobox:** prevent current value to be filterer when deleted on input ([15d50eb](https://github.com/ovh/design-system/commit/15d50eb2d2c2366e22b3a9b8099519de41cda0fe))
* **doc:** add missing info on subcomponent controls ([da03930](https://github.com/ovh/design-system/commit/da03930dfd9f4ca13204120770a4dcda7b2cd35c))
* **doc:** address typo errors ([7ad7a71](https://github.com/ovh/design-system/commit/7ad7a716983ef1a5e392c4300e4a3cb9606cf3d4))
* **doc:** align correctly badges & buttons ([adca8cd](https://github.com/ovh/design-system/commit/adca8cdeb3b5c5ab37713e62a0461ac8fa3fc909))
* **doc:** correct typos or strange sentences ([aa6fa4b](https://github.com/ovh/design-system/commit/aa6fa4b2478008aebedda6a49e3f148ea819a38b))
* **doc:** hide useless name control on Icon All page ([3907662](https://github.com/ovh/design-system/commit/3907662d77c29f1423cfc8070a9720ddd5515e81))
* **doc:** remove templateLiteral from interface list ([bf759a3](https://github.com/ovh/design-system/commit/bf759a3c8fb12db25f9889d8e66e05d7a4b42374))
* **doc:** remove unused input control ([a6102dd](https://github.com/ovh/design-system/commit/a6102dd1948331a6c84b40d6e1596c7d4f70d208))
* **doc:** update Message with latest doc changes ([1b8a9e7](https://github.com/ovh/design-system/commit/1b8a9e7ff07bf2b499d967ce928234fa348edd81))
* **input:** enforce loading width to match action button ([9be296f](https://github.com/ovh/design-system/commit/9be296fc4cb36b5c734c01708dcc57905f44b13a))
* **input:** focus input on clear ([2240723](https://github.com/ovh/design-system/commit/22407231513c9f3dfe9c04ce1aa071c99c2619a8))
* **input:** prevent displaying actions on controlled input when spamming value ([1878e1e](https://github.com/ovh/design-system/commit/1878e1e60e0d38c78d5c2d683917f8259124e489))
* **input:** use correct action color & update doc ([db2ed86](https://github.com/ovh/design-system/commit/db2ed860e48b418b9cef8d678c302b0c93f6f5ad))
* **lib:** update build to work with React v19 & add vite example app ([0e29ef7](https://github.com/ovh/design-system/commit/0e29ef7c0e23ebabc9e4967f6509dc123330844e))
* **link:** allow custom onClick function ([fd9d498](https://github.com/ovh/design-system/commit/fd9d49879a8733c7e495583884c384e32b777374))
* **link:** enforce baseline on empty text ([0f40e17](https://github.com/ovh/design-system/commit/0f40e173b53cd02aa64692347839a50227e6af57))
* **link:** enforce disabled style to prevail primary color ([4e13d2e](https://github.com/ovh/design-system/commit/4e13d2ee8225a21499bfb97a0ddcfcd5d2dc8bab))
* **overlays:** add missing className prop ([0489ca0](https://github.com/ovh/design-system/commit/0489ca0903954927fc30ca28c0bf55d3e38924be))
* **phone-number:** display country names correcty on webkit browsers ([2b22e15](https://github.com/ovh/design-system/commit/2b22e1583fdd823ee05bddc2f9b0cda144c2833c))
* **phone-number:** manage validation on country change ([af80035](https://github.com/ovh/design-system/commit/af80035c7464601226a649df9e6363bc85f752fc))
* **phone-number:** put back correct style when removing country list ([6661eb2](https://github.com/ovh/design-system/commit/6661eb217da1db269374c1a157a5268c381333fe))
* **quantity:** apply missing input state styles ([bea2856](https://github.com/ovh/design-system/commit/bea28562ebbdce83fee977daaff9d9cb261d06da))
* **radio:** set correct size ([d95a5a2](https://github.com/ovh/design-system/commit/d95a5a22265d325c059c8527b70f2efbabe279b0))
* **range:** change thumb color on disable state ([f86c886](https://github.com/ovh/design-system/commit/f86c886b77372721ca81e7a60c07aae7f73938f4))
* **range:** focus thumb on track click ([c03e36b](https://github.com/ovh/design-system/commit/c03e36b2922c935eb91dc140df991648434202aa))
* **select:** add missing name & hidden field && add to example app ([706065a](https://github.com/ovh/design-system/commit/706065a08ca93c51ee19493f2630b5e95382ec12))
* **select:** add missing onValueChange & value props ([e7f7788](https://github.com/ovh/design-system/commit/e7f7788627385605cc8c809a3cbc06e9abb69573))
* **select:** change cursor on readonly state ([be3e5f5](https://github.com/ovh/design-system/commit/be3e5f55e1fa409bd65c122f056e0b434af8b2a6))
* **style:** remove useless grid prefix on gap properties ([b3212f6](https://github.com/ovh/design-system/commit/b3212f6cc2893921ba3922f3904ae3d6e32c368f))
* **table:** add missing exports & update doc ([e6bb0e0](https://github.com/ovh/design-system/commit/e6bb0e082fcb6035190239a4509a87256d8a39ea))
* **tag:** enforce button type to be button ([d0cc8fd](https://github.com/ovh/design-system/commit/d0cc8fdac098d6f6a214a3c531b567c4d61173ce))
* **tag:** font-family in mixin and improve documentation ([31ee17a](https://github.com/ovh/design-system/commit/31ee17a83fd10f98ccc9d27398a9ba8dd1dea277))
* **textarea:** apply missing input state styles ([5eed09d](https://github.com/ovh/design-system/commit/5eed09df4695f4c477af0f0712a66f2cb0ced9de))


### Features

* **accordion:** clean implementation ([5d4fe22](https://github.com/ovh/design-system/commit/5d4fe22d57efd887ffe7ac455fdedb86ace4b61d))
* **accordion:** enhance multiple behavior and remove unused doc example ([a2d825e](https://github.com/ovh/design-system/commit/a2d825e53f429ba7505c82f9cae32c9eeb91d65e))
* **accordion:** implement component ([54e54f1](https://github.com/ovh/design-system/commit/54e54f1ad31f43ff0c3061316945ef49d32de99d))
* **accordion:** props order ([3868064](https://github.com/ovh/design-system/commit/3868064e53940cfe83368e3d080df535e5e4da49))
* **breadcrumb:** implement component ([b0035a2](https://github.com/ovh/design-system/commit/b0035a2a65a9a9d35c7a96eabfa695d7187475b5))
* **button:** set type as button by default ([09f269f](https://github.com/ovh/design-system/commit/09f269ffec5c80f2f5fd00d69c1146cc3a97ae59))
* **card:** adds card component to react ([4eba34a](https://github.com/ovh/design-system/commit/4eba34a9cd29f5f5230c08ea086e7ba55beb46e5))
* **card:** removed unused code & improve doc ([9bfba0a](https://github.com/ovh/design-system/commit/9bfba0a1c6a6c2e1e749c5fb360575f6a867cf09))
* **card:** update color options to use ODS_CARD_COLORS constant ([67e172d](https://github.com/ovh/design-system/commit/67e172d0be9545d7ebb2980a8f28843ce865de0e))
* **checkbox:** add checkbox group ([54f8013](https://github.com/ovh/design-system/commit/54f80137378b76807ccf64cfac5dae6022a17814))
* **checkbox:** apply cursor style on label ([f199805](https://github.com/ovh/design-system/commit/f199805697d729a81da22eb319b37da26388ea94))
* **checkbox:** implement component ([35246d7](https://github.com/ovh/design-system/commit/35246d7dea4772a866d10cd1dbff4109a21440dd))
* **clipboard:** implement component ([9c8d167](https://github.com/ovh/design-system/commit/9c8d167bc3bd2d59fd88ee3f1adf7043a3afe6ac))
* **clipboard:** refactor component to use composition ([f6d4e9b](https://github.com/ovh/design-system/commit/f6d4e9b9b86b1d6705a48289244006ffe4fe3f1d))
* **clipboard:** update prop handling and tooltip styling ([2b6c943](https://github.com/ovh/design-system/commit/2b6c943761608b884eef5c12e172f7309f63996a))
* **clipboard:** update storybook controls and cleanup clipboard imports ([71978c6](https://github.com/ovh/design-system/commit/71978c6c44d25071dabebc75b2582e610a70c992))
* **code:** implement component ([7956170](https://github.com/ovh/design-system/commit/7956170992fee245f9e2d58ffe9e21244930a3f1))
* **code:** optimize optional clipboard render & add custom style story ([b92d234](https://github.com/ovh/design-system/commit/b92d234e75bb14a956b2be4c2618e4c9c89f00af))
* **combobox:** add styles for disabled and read-only states ([a8d6859](https://github.com/ovh/design-system/commit/a8d6859f1fb4a89963cf3d3bbabd773337cc4a2b))
* **combobox:** add support for invalid state and improve control styling ([d865629](https://github.com/ovh/design-system/commit/d8656292b11e6738f127fa9f484e6d16eaf04e0d))
* **combobox:** implement component ([d6c94cf](https://github.com/ovh/design-system/commit/d6c94cfb8456e158f8f37d5df0d9abde57ec2d06))
* **combobox:** implement multiple ([bcb72b3](https://github.com/ovh/design-system/commit/bcb72b360532b7cefa7253aab4d80cac266e4240))
* **components:** add specific css layer to isolate ods style ([0e84600](https://github.com/ovh/design-system/commit/0e84600f3b546a93b1c94678a4644db0671cdbed))
* **components:** bump [@ark-ui](https://github.com/ark-ui) to 5.9.0 ([2bc36c9](https://github.com/ovh/design-system/commit/2bc36c93444a987ee6606779a10b853afaa96cd7))
* **components:** separate css layers given atomic level ([1d9a8c5](https://github.com/ovh/design-system/commit/1d9a8c5d11b9a4116a166fe3249142669db08a62))
* **datepicker:** implement component ([c6297d1](https://github.com/ovh/design-system/commit/c6297d12deb426d14582cc8224fad06b452fd1bc))
* **datepicker:** use separated trigger to open content ([3f0a1b4](https://github.com/ovh/design-system/commit/3f0a1b4eab029c710682115fd4b945695b414fb8))
* **divider:** add OdsDivider component with styles and tests ([357ee5a](https://github.com/ovh/design-system/commit/357ee5a003113a4c44aac7e38f4add2db9fb0e4b))
* **divider:** improve documentation ([290548a](https://github.com/ovh/design-system/commit/290548a41cbbafb6b2e670003014e7abe1e6e3da))
* **divider:** improve documentation ([d618621](https://github.com/ovh/design-system/commit/d61862138e3806a7c980a74a7acb4b605f40e542))
* **doc:** add & update doc for p3 ([0ef64dc](https://github.com/ovh/design-system/commit/0ef64dc0fef284050a64c892525cbc5c8ec745b5))
* **doc:** add all extraInfo & update rendering ([081db44](https://github.com/ovh/design-system/commit/081db44bcb329fbc02b5dc93cc82c7800351e3ff))
* **doc:** add components gallery page ([2e34c17](https://github.com/ovh/design-system/commit/2e34c1727c3b519971b8333999825f74bf30a60a))
* **doc:** add custom transform to fix react source code display ([6306dff](https://github.com/ovh/design-system/commit/6306dffe65ca816405c9e435656564e792cb80db))
* **doc:** add description on each exposed component property ([03c30bb](https://github.com/ovh/design-system/commit/03c30bb9e9a8ad28d56f2079419b76d066da7c92))
* **doc:** add details about typescript module resolution ([ca033d3](https://github.com/ovh/design-system/commit/ca033d3d1b66e2808fdafa8fa1a93365cb1f366a))
* **doc:** add form guide ([1a380cc](https://github.com/ovh/design-system/commit/1a380cc8b88a32723332219362d3d458225a6210))
* **doc:** add invalid control on radioGroup demo ([53b985f](https://github.com/ovh/design-system/commit/53b985f23aff75b2a520ab572b7882665d9cffc0))
* **doc:** add technical anatomy ([3e403fa](https://github.com/ovh/design-system/commit/3e403faf49c195dc0c05afc1fbe89c01e14a7776))
* **doc:** add text, medium & updated datepicker img ([78c9d99](https://github.com/ovh/design-system/commit/78c9d9968d62832211ce7a76ae96b5ceb7122b86))
* **doc:** add updated anatomy imgs in new a sub-section in usage ([bd2174f](https://github.com/ovh/design-system/commit/bd2174fe44d910badf371c645207beb6550a8dd1))
* **doc:** allow extra info on specific sub component on tech spec ([a95b2f1](https://github.com/ovh/design-system/commit/a95b2f1810bbfc52aa826f923cb3f689dfe8055b))
* **doc:** bump storybook to 8.6.12 ([6449ec7](https://github.com/ovh/design-system/commit/6449ec7559f7e33486db6a10eb8a64b89efeed65))
* **doc:** handle custom tag on typedeoc generated files + improve long enum render ([24f2179](https://github.com/ovh/design-system/commit/24f2179a96579361a48479e2e21e3d41442a7e32))
* **doc:** improve component enums/interfaces/unions generation ([9ea4919](https://github.com/ovh/design-system/commit/9ea49199e9076fa11b79a39bb692c26ec2a49e8f))
* **doc:** improve component props generation && fix few components interfaces ([e3493e2](https://github.com/ovh/design-system/commit/e3493e23a50fb4cac3d14f0cf4218d7f72f783b1))
* **doc:** improve datepicker Demo ([6eb0f06](https://github.com/ovh/design-system/commit/6eb0f062ff04351f88d40c08b49249c97e2d120d))
* **doc:** init v19 release note ([91d81b0](https://github.com/ovh/design-system/commit/91d81b05ad59cfce6ce84546dd0660221742c5a4))
* **doc:** normalize demo controls ([103dae2](https://github.com/ovh/design-system/commit/103dae27ca623afd1fb85c2abe48780ece42a288))
* **doc:** remove 17 to 18 docs & add migration to 19 ([eea4984](https://github.com/ovh/design-system/commit/eea4984d2f4346645a578b482a5c4089a592e18d))
* **doc:** replace Link by ExternalLink & fix storybook links ([05f6fb4](https://github.com/ovh/design-system/commit/05f6fb4dfc3a9536b99e109bd21838d4a8b31f94))
* **doc:** reword doc & add navigation section ([1de2125](https://github.com/ovh/design-system/commit/1de21254a85efbd9b2cafa0fc35e260f74027f63))
* **doc:** update identityCard, use correct syntax & rework wording ([50a6719](https://github.com/ovh/design-system/commit/50a6719254606af513a74e1e5d17258bdc6bf60f))
* **drawer:** enable pointer interaction outside the element ([332e400](https://github.com/ovh/design-system/commit/332e4009a0ba190317427a0a289b1b526df05d97))
* **drawer:** implement component ([f207ea3](https://github.com/ovh/design-system/commit/f207ea3d84b642b72fe0ce848569f98e98a425e9))
* **drawer:** update class naming convention and typing adjustments ([31e4d12](https://github.com/ovh/design-system/commit/31e4d121f2d1a0c7ad7f85c7f8096bc1d7f96211))
* **drawer:** update styles and improve component structure ([d011946](https://github.com/ovh/design-system/commit/d01194653cdeca599be277a6622e0ee76344b647))
* **examples:** add a nextJS example app ([ee6b59a](https://github.com/ovh/design-system/commit/ee6b59ae5704132d4f5732022724f6c38da54d92))
* **file-upload:** implement component ([a235e9d](https://github.com/ovh/design-system/commit/a235e9de7a3d1822980b58aa8dea18157cba20f5))
* **icon:** add updated icons with correct ratio ([9b417d4](https://github.com/ovh/design-system/commit/9b417d47a42da53db079692d73a30883a9ab5568))
* **input:** expose mask state enum ([5db98f4](https://github.com/ovh/design-system/commit/5db98f4ef2947a428a2bb47625d80aee51cabcbd))
* **input:** implement component ([5a8b47c](https://github.com/ovh/design-system/commit/5a8b47c25fcecae8fa8d692fa02f962924bc2c3f))
* **input|textarea:** add invalid prop to enforce error style ([cc32703](https://github.com/ovh/design-system/commit/cc32703f68e4a2b103af998059fd1abdbef8e55e))
* **medium:** implement component ([f9c805a](https://github.com/ovh/design-system/commit/f9c805a34c3558fdb18372418a21d2799f5e0797))
* **message:** implement component ([564f6a1](https://github.com/ovh/design-system/commit/564f6a177d2d97c62563f9cb7819ad7718f0f3a3))
* **modal:** implement component ([1fac5db](https://github.com/ovh/design-system/commit/1fac5dbef371ced79895d924311856f80b7af59f))
* **ods-react:** bump to ark 5.12.0 ([34f962a](https://github.com/ovh/design-system/commit/34f962af4ac0212467bee5500900f398f4b127cd))
* **overlays:** add createPortal prop to components using Portal ([858f5af](https://github.com/ovh/design-system/commit/858f5afdba875b2fcc1226a9dc46d2eca13a14dc))
* **overlays:** allow prop extend on non DOM elements ([912f320](https://github.com/ovh/design-system/commit/912f320393cf90d2510f84ff1f0703c89532d4d0))
* **pagination:** add page size selector and enhance total items rendering ([cd65701](https://github.com/ovh/design-system/commit/cd6570125bb72a1514b5c8bd4204f5612abee7e0))
* **pagination:** add props and refactor components structure ([781544e](https://github.com/ovh/design-system/commit/781544ea13920fc90eaa6f56b42761894206e95f))
* **pagination:** add totalItemsLabel with custom render ([7444a9b](https://github.com/ovh/design-system/commit/7444a9b0a04080902e1164ef7827b3afd82219c7))
* **pagination:** implement component ([d7c5747](https://github.com/ovh/design-system/commit/d7c5747a6fc4627fbea945c21eb6a8f205cefb65))
* **pagination:** refactor components for modularity and add custom style support ([041128f](https://github.com/ovh/design-system/commit/041128f13203853fb8688edd7071860e88f89bb9))
* **pagination:** remove unused exports ([36e18b8](https://github.com/ovh/design-system/commit/36e18b83d9253a3b9c773dac93ac12ca535dafcd))
* **password:** implement component ([ee13e1a](https://github.com/ovh/design-system/commit/ee13e1a4b67b544b8ede471825639da55053f9f0))
* **phone-number:** implement component ([85fec75](https://github.com/ovh/design-system/commit/85fec759e58c8fc8f4898bc66c87f48a4a88dc9f))
* **popover:** add onOpenChange prop ([63b8823](https://github.com/ovh/design-system/commit/63b8823f73a207d746f702d77c62cc7183d5e835))
* **progressBar:** implement component ([0ad1826](https://github.com/ovh/design-system/commit/0ad1826a89680728184bdb703aef26377914c826))
* **quantity:** implement component ([65922c3](https://github.com/ovh/design-system/commit/65922c30f017be880c5cb6eedf3695ec69bb2bf1))
* **radio:** apply cursor style on label ([a45f01f](https://github.com/ovh/design-system/commit/a45f01f96a9252ad9efdd2658d2e12ac45882fd8))
* **radio:** implement component ([2986ce3](https://github.com/ovh/design-system/commit/2986ce3f7094481b002f38bacb671bcc1e6ba155))
* **range:** implement component ([d2e87e5](https://github.com/ovh/design-system/commit/d2e87e53db126dd7435f162492173c1b97162f20))
* **range:** set disabled style to bounds ([cc59d64](https://github.com/ovh/design-system/commit/cc59d640e6f112cc40fd685274955bde6c248338))
* **select:** add fitControlWidth prop ([cb15d2a](https://github.com/ovh/design-system/commit/cb15d2a7eac1ba66b83cb01b3e4f1ee1ad115089))
* **select:** implement component ([277dc35](https://github.com/ovh/design-system/commit/277dc354104e635f01204cd4a91246ccddfba5ff))
* **skeleton:** initiate skeleton component ([57b5bf8](https://github.com/ovh/design-system/commit/57b5bf8cf0993e1457b45dfe3d5967c3bbd09819))
* **styles:** add background color for invalid states across form elements ([dd973e5](https://github.com/ovh/design-system/commit/dd973e53cb7df2b73cdd34a8893baae815334c82))
* **switch:** implement component ([5f8352b](https://github.com/ovh/design-system/commit/5f8352b89a64426826ef187a0b78c45c222f6f9f))
* **switch:** remove invalid prop as it's not a form element anymore ([1b48e25](https://github.com/ovh/design-system/commit/1b48e25e81cb210890149e71bc62aa8c97d80738))
* **table:** add OdsTable component and related files ([2831a00](https://github.com/ovh/design-system/commit/2831a003cb392c90be0989667e313dd42e1deebf))
* **table:** simplifies code by removing excess table ([22f2815](https://github.com/ovh/design-system/commit/22f28157d7fa252c480a4b49d8fd88ab96957a59))
* **tabs:** add controlled behavior ([af6ab39](https://github.com/ovh/design-system/commit/af6ab39f6d5e37f4d3fd1d5f2493ba57eadb8ce2))
* **tabs:** implement component ([6172e2b](https://github.com/ovh/design-system/commit/6172e2b7edd163ecccf81002edbdb12a16d9c1e6))
* **tabs:** improve accessibility & documentation ([a85042a](https://github.com/ovh/design-system/commit/a85042ab8d550e950df101c82ad6c28d518bee47))
* **tabs:** improve documentation ([fd5ba2f](https://github.com/ovh/design-system/commit/fd5ba2f69b370f077cbe6415ab7dc608a8e03679))
* **tabs:** improve exports ([816c25c](https://github.com/ovh/design-system/commit/816c25cb4e414919c7b9ed5040894cd9b3f42f14))
* **tag:** adds tag component with tests and doc ([5ad1e4b](https://github.com/ovh/design-system/commit/5ad1e4b386e13df22282d6940c7a64386d716da7))
* **tag:** replaced the native div with a native button ([f3acc0b](https://github.com/ovh/design-system/commit/f3acc0b763ebcd27a2770e81bb4e9297524c06b3))
* **text:** add label preset ([4e986f9](https://github.com/ovh/design-system/commit/4e986f924424c288136e74e14d92a64f27a7bb5d))
* **text:** fix typing to allow label specific attribute ([20d65a9](https://github.com/ovh/design-system/commit/20d65a9962109d69b61b4745ada4914276f059a7))
* **themes:** add new selected design tokens ([5636b14](https://github.com/ovh/design-system/commit/5636b14361f1a0802e6b06c436b00e64d116ed5a))
* **themes:** enforce ods layers order ([0337d3e](https://github.com/ovh/design-system/commit/0337d3e519aebb014eaee220c22b59b66d9a886e))
* **themes:** replace source-code-pro with variable fonts ([9e23e05](https://github.com/ovh/design-system/commit/9e23e0596e0f4630795c2352fc8a61169885f311))
* **themes:** replace source-sans-pro with variable fonts ([c44fdfc](https://github.com/ovh/design-system/commit/c44fdfc04197ba6ee661c44e1d52d516c0a692cb))
* **timepicker:** implement component ([7687b4f](https://github.com/ovh/design-system/commit/7687b4feb8a7d3be3e28e7202974cf43606da5f4))
* **toggle:** implement component ([a07a8b8](https://github.com/ovh/design-system/commit/a07a8b8f19e81c6e70776f5706b2e74cd77b32f4))
* **toggle:** improve BEM structure ([7050dc4](https://github.com/ovh/design-system/commit/7050dc462aa16e38a41bdefd49b9483a8f72dbd7))
* **toggle:** improve scss naming ([a70bd6d](https://github.com/ovh/design-system/commit/a70bd6d7440219980a8ad0627d803fa9176be963))
* **toggle:** move labels into a new sub-component ([b979711](https://github.com/ovh/design-system/commit/b9797114a261da637f93734783fee25460fd0b54))
* **toggle:** scss & docs optimization ([d3fe7a1](https://github.com/ovh/design-system/commit/d3fe7a1f0bfab3f02976fcfcc43c5c8b2e259802))
* **tooltip:** add onOpenChange prop ([9935689](https://github.com/ovh/design-system/commit/9935689c8a0f279cabe59223d6cbebd480fd7008))
* **tooltip:** improve tooltip behavior when clicking on trigger ([49bbd5c](https://github.com/ovh/design-system/commit/49bbd5c75f8ca7f3c04a0ed72e46fbcaf79bc50d))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [18.6.3](https://ovh.github.io/design-system/v18.6.3/?path=/docs/design-system-changelog--page) (2025-06-06)
[compare](https://github.com/ovh/design-system/compare/v18.6.2...v18.6.3)

### Bug Fixes

* **pagination:** create pageList with only visible pages to avoid creating infinite DOM <li> components when totalPage is a big number ([ed111e5](https://github.com/ovh/design-system/commit/ed111e59947513cb65ca1e38e6c502e5383633e6))
* **pagination:** enhance large dataset handling ([ff67682](https://github.com/ovh/design-system/commit/ff676823238577714de938d44b29e574477b98ef))
* **pagination:** update spec tests to match new handling ([b6aa99f](https://github.com/ovh/design-system/commit/b6aa99fb95f4d4e5302b6770b06c6bb18b880b90))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [18.6.2](https://ovh.github.io/design-system/v18.6.2/?path=/docs/design-system-changelog--page) (2025-04-10)
[compare](https://github.com/ovh/design-system/compare/v18.6.1...v18.6.2)

### Bug Fixes

* **combobox:** add empty state classes for improved visibility when no items are present ([455727c](https://github.com/ovh/design-system/commit/455727ce6c87bd1631845467d3f2a6b5a90c8c9d))
* **combobox:** combobox reselecting cleared value not visible ([6f5d87e](https://github.com/ovh/design-system/commit/6f5d87ead0f60ff5108a55ed5f390ff414593a21))
* **combobox:** ensure 'add new entry' option visibility when no items are present ([e345d6d](https://github.com/ovh/design-system/commit/e345d6d12980eefcc8111c350b9c59557f955753))
* **combobox:** handling duplicates when using value or default value in allow multiple ([817f6ba](https://github.com/ovh/design-system/commit/817f6ba7e9d04d585480000fc856900a017766c1))
* **combobox:** hide 'add new entry' option when input is cleared ([4c09f80](https://github.com/ovh/design-system/commit/4c09f80efc4ab06ac7e69de4508705aceb5d6f6f))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [18.6.1](https://ovh.github.io/design-system/v18.6.1/?path=/docs/design-system-changelog--page) (2025-03-28)
[compare](https://github.com/ovh/design-system/compare/v18.6.0...v18.6.1)

### Bug Fixes

* **clipboard:** leaving padding handling to input component ([a0d6950](https://github.com/ovh/design-system/commit/a0d69502be3c6f67b814409df96f0e83e8853de0))
* **clipboard:** reset padding when isMasked isnt defined ([bb24bcc](https://github.com/ovh/design-system/commit/bb24bcc9179d387980aede4a29c138901ddc64c5))
* **input:** adds missing padding & remove useless margin from clipboard ([6dd2f94](https://github.com/ovh/design-system/commit/6dd2f947301338803bb6785f26507ea4aa66a370))



[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [18.6.0](https://ovh.github.io/design-system/v18.6.0/?path=/docs/design-system-changelog--page) (2025-03-25)
[compare](https://github.com/ovh/design-system/compare/v18.6.0-alpha.2...v18.6.0)

**Note:** Version bump only for package ods





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [18.6.0-alpha.2](https://ovh.github.io/design-system/v18.6.0-alpha.2/?path=/docs/design-system-changelog--page) (2025-03-17)
[compare](https://github.com/ovh/design-system/compare/v18.6.0-alpha.1...v18.6.0-alpha.2)

**Note:** Version bump only for package ods





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [18.6.0-alpha.1](https://ovh.github.io/design-system/v18.6.0-alpha.1/?path=/docs/design-system-changelog--page) (2025-03-11)
[compare](https://github.com/ovh/design-system/compare/v18.6.0-alpha.0...v18.6.0-alpha.1)

**Note:** Version bump only for package ods







[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [18.6.0-alpha.0](https://ovh.github.io/design-system/v18.6.0-alpha.0/?path=/docs/design-system-changelog--page) (2025-02-27)
[compare](https://github.com/ovh/design-system/compare/v18.5.3...v18.6.0-alpha.0)

### Bug Fixes

* **button:** adjusted height of all buttons to match Figma ([85bbe76](https://github.com/ovh/design-system/commit/85bbe76b38b380edeffe8fde50ab192adf556553))
* **combobox:** allow correct arrow navigation on new items on multiple mode ([300fded](https://github.com/ovh/design-system/commit/300fded3eb3c6bbfb0b2d97fe3f599185d6cc826))
* **combobox:** always display new entry on multiple mode ([7d406c1](https://github.com/ovh/design-system/commit/7d406c1ca707971c5cc389ebc3d459e67ef7b841))
* **combobox:** clearing input does not clear selection on multiple mode ([4b3e4ec](https://github.com/ovh/design-system/commit/4b3e4ecbf7bbf464af62ca08acd16a34d5c4962f))
* **combobox:** escape create new item HTML content ([1b1d933](https://github.com/ovh/design-system/commit/1b1d933004e344fd7359b4c18e5f658fa31236d4))
* **combobox:** escape RegExp when filtering ([a327ca3](https://github.com/ovh/design-system/commit/a327ca38c8471469382fe820cc777fd029011e83))
* **doc:** add missing icons on icon accessibility section ([934feac](https://github.com/ovh/design-system/commit/934feac27fc01d4a674687a745541feb2576a4eb))
* **modal:** keep native dialog backdrop on Escape press when non dismissible ([9d4e7f9](https://github.com/ovh/design-system/commit/9d4e7f92045728fb1e04ba442ee64968354fead3))


### Features

* **combobox:** add group ([d2175e2](https://github.com/ovh/design-system/commit/d2175e281de5ec87e78df4243aea1a01a0d51d85))
* **combobox:** add highlight feature ([53a3e7d](https://github.com/ovh/design-system/commit/53a3e7d6fb8b46c213c097ad7bf077182d32b0bc))
* **combobox:** add odsFilter event emission ([b549fd1](https://github.com/ovh/design-system/commit/b549fd1ff207cfdeb9ac2b7459d94437efb3225a))
* **combobox:** add positionning strategy attribute ([15dff44](https://github.com/ovh/design-system/commit/15dff44f655f3d45ab5c8b7ec99ba527d668c888))
* **combobox:** add warn when missing value on item ([0b43bc6](https://github.com/ovh/design-system/commit/0b43bc641ba4e3e97497107e4fbf7259d5327401))
* **combobox:** apply spacing on tags on multiple mode ([9493241](https://github.com/ovh/design-system/commit/94932413201d858a66bbcf5509f14ae43cafc1c7))
* **combobox:** implement component ([cdeeca4](https://github.com/ovh/design-system/commit/cdeeca46bbc72d05fc850454d9feb75fa1b6c0f3))
* **combobox:** reposition dropdown on search height changes ([9e8e5d6](https://github.com/ovh/design-system/commit/9e8e5d686e047aa2ea35b95faad486c1a52dc73d))
* **combobox:** update add new element design ([ba6f6ad](https://github.com/ovh/design-system/commit/ba6f6adc1b973137ff2a18b72937cd947881c567))
* **icon:** apply a11y rules & update documentation accordingly ([0a5b33f](https://github.com/ovh/design-system/commit/0a5b33fd1e992a403eff52989f6b3ee97d75e8cf))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [18.5.3](https://ovh.github.io/design-system/v18.5.3/?path=/docs/design-system-changelog--page) (2025-02-18)
[compare](https://github.com/ovh/design-system/compare/v18.5.2...v18.5.3)

### Features

* **select:** add positionning strategy attribute ([0f6b38d](https://github.com/ovh/design-system/commit/0f6b38dfb6d07216c61560b3e39c3223ed6ea885))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [18.5.2](https://ovh.github.io/design-system/v18.5.2/?path=/docs/design-system-changelog--page) (2025-02-18)
[compare](https://github.com/ovh/design-system/compare/v18.5.1...v18.5.2)

### Bug Fixes

* **code:** render indentation correctly ([34338d9](https://github.com/ovh/design-system/commit/34338d9b8744b37b1cd22c7100ed8108f0cdfe50))
* **input:** disabled style ([8676098](https://github.com/ovh/design-system/commit/867609820a4243a0e8183a03ab346d9caac44f4e))
* **phone-number:** debounce keydown ([07ff31a](https://github.com/ovh/design-system/commit/07ff31ae9f40e474b4eca82bdba211d6a82c595b))
* **phone-number:** improve e2e tests ([d8cef64](https://github.com/ovh/design-system/commit/d8cef64b2b6b9962e7225f5c2cc6fd13c9c02ebb))
* **phone-number:** improves tests for countries order ([0557735](https://github.com/ovh/design-system/commit/0557735ad640d648150ee4e65217f46d81ad95d1))
* **phone-number:** sort phone number  when locale changes ([8583f62](https://github.com/ovh/design-system/commit/8583f62a0dad33b57c32e98259a73073119ec062))
* **tabs:** improve border-bottom to match content width ([1cc2034](https://github.com/ovh/design-system/commit/1cc2034591c49cc317b22cedbd668828585cadeb))


### Features

* **code:** add tooltip on copy button ([882aea7](https://github.com/ovh/design-system/commit/882aea7caa9ee9c1336d2ab882fde862f0fdfd10))
* **modal:** add part on content + doc about overlays ([5a8ea8a](https://github.com/ovh/design-system/commit/5a8ea8aed0492023a38ed4ce48450816543aba13))
* **phone-number:** add scroll on type letter ([a75d749](https://github.com/ovh/design-system/commit/a75d749d38d851be7140b1f23d5a9f82dafcf86d))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [18.5.1](https://ovh.github.io/design-system/v18.5.1/?path=/docs/design-system-changelog--page) (2025-02-04)
[compare](https://github.com/ovh/design-system/compare/v18.5.0...v18.5.1)

### Bug Fixes

* **accordion:** clickable element inside accordion ([0027cc4](https://github.com/ovh/design-system/commit/0027cc44d9ece67ca80ab0e800fae7bf78cc173f))
* **checkable:** radio & checkbox focus on error ([682dc4a](https://github.com/ovh/design-system/commit/682dc4a8ed183de993bd189dde43742f934f68e7))
* **code:** custom width icon copy always on right ([8adc01d](https://github.com/ovh/design-system/commit/8adc01d7459ff00402aa8f70eecb467643a8d8f8))
* **datepicker:** clearable with wrong input value ([e155b11](https://github.com/ovh/design-system/commit/e155b11aabdd49f348e6cbb168afe00679884cbc))
* **datepicker:** modal overflow ([2a6b671](https://github.com/ovh/design-system/commit/2a6b6716f39d3dadf363b2114ed440cc4256036e))
* **doc:** ensure components are rendered on canvas tab ([8a1fa7a](https://github.com/ovh/design-system/commit/8a1fa7a279ff36b872f9725ce3031ae877172b3e))
* **doc:** remove randomness ID on headings ([4175221](https://github.com/ovh/design-system/commit/4175221ca37f8186147ca9078ca5e9cc954c90be))
* **input:** add type change & clearable button on nullable value ([4e00af2](https://github.com/ovh/design-system/commit/4e00af2f4ff2eb0be91122ba939f87e5d5dcab53))
* **input:** clearable button display ([bc56399](https://github.com/ovh/design-system/commit/bc56399689da1f4f3c94a5bfc95e0dd0669aab34))
* **input:** clearable on input number ([b7971de](https://github.com/ovh/design-system/commit/b7971de4922eb3a45a21db238f5d5a0237c31493))
* **input:** test with input number type letter ([b231417](https://github.com/ovh/design-system/commit/b2314174c47fb75fc7fd9545111b745d05abc671))
* **overlay:** escape id & shadow id ([b33fbd3](https://github.com/ovh/design-system/commit/b33fbd32abc7b35ce6d4214edeaaf496da8ded48))
* **phone-number:** reset select ([8678639](https://github.com/ovh/design-system/commit/86786399009ea7373f89b2a04e8a3a9207f6938e))
* **timepicker:** message depreciation ([74e8430](https://github.com/ovh/design-system/commit/74e8430633902726a9d7d441dd163af9178156d3))
* **timepicker:** typo oOdsTimezonesPreset ([5e10b64](https://github.com/ovh/design-system/commit/5e10b64df69c281a79b2960c8469f63064cdf50e))


### Features

* **clipboiard:** add a11y ([300eb1c](https://github.com/ovh/design-system/commit/300eb1cc47d12efc262f402717f34b2d8408054f))
* **doc:** remove a11y plugin ([d89d726](https://github.com/ovh/design-system/commit/d89d7261ca1aff1a2b6f8ccf7f8fc84d51a25775))
* **medium:** add image part ([fd2de1d](https://github.com/ovh/design-system/commit/fd2de1d541be7c4e4789edb07a9f3e7f6f60f513))
* **password:** add maxlength & minlength attributes ([def9e90](https://github.com/ovh/design-system/commit/def9e905d707f5acafe28845989aa02f75292fe1))
* **textarea:** add maxlength & minlength attributes ([c987918](https://github.com/ovh/design-system/commit/c9879189372efdb686e0b212f5030206a6468754))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [18.5.0](https://ovh.github.io/design-system/v18.5.0/?path=/docs/design-system-changelog--page) (2025-01-20)
[compare](https://github.com/ovh/design-system/compare/v18.4.1...v18.5.0)

### Bug Fixes

* **accordion:** udpate disable state to be allowed on open state ([5cfd2ec](https://github.com/ovh/design-system/commit/5cfd2ec62a434e55128fb4426ab614c14c6bb097))
* **dialog:** tabindex -1 ([d25c33e](https://github.com/ovh/design-system/commit/d25c33ec42b15889cd6e98e7614755913c3c43a2))
* **doc:** prevent heading spacing with hidden elements ([1d5ebeb](https://github.com/ovh/design-system/commit/1d5ebeb3bd23d26838fb669ba9a5c5dc1d951ea8))
* **drawer:** context transform ([d121750](https://github.com/ovh/design-system/commit/d121750158563b9e54dc6c3cd24cf931d43f3ded))
* **drawer:** docs canvas without drawer & position demo ([920a2b4](https://github.com/ovh/design-system/commit/920a2b47b439b7ba539d39250980f4633072aad9))
* **drawer:** typo & canvas without context ([f1f6db6](https://github.com/ovh/design-system/commit/f1f6db6b29eb167c17233dfc819f463c37e217ce))
* **drawer:** typo on demo ([def5892](https://github.com/ovh/design-system/commit/def58927d857a8d8efaa991c7a60724f66e24af7))
* **link:** improv doc & style mixin ellipsis ([cd92599](https://github.com/ovh/design-system/commit/cd92599323be3c7a4f018bca9e3c01c3f7d017de))
* **modal:** add min-width & test size ([dcf0d37](https://github.com/ovh/design-system/commit/dcf0d372ad9c812a40d72aabae1da0895067c716))
* **modal:** mobile alignment & docs ([c61f67c](https://github.com/ovh/design-system/commit/c61f67c746bad6ff9dd60a6e01f4447c12270cbe))
* **range:** css variable ([7174c41](https://github.com/ovh/design-system/commit/7174c416397fafcacbf97963bd74a74d6df52d8c))
* **range:** disabled ticks ([9f4f070](https://github.com/ovh/design-system/commit/9f4f07049e264dac2957266be71c1fe39f39f19b))
* **range:** ratio calculation ([5747029](https://github.com/ovh/design-system/commit/5747029e54c1761727c3ac966f5e0c389e943e06))
* **range:** thumb clickable zone ([b460773](https://github.com/ovh/design-system/commit/b4607732ba61bade4ad5b6383cd5de185a015ebc))
* **tooltip:** flickering & review ([e77bdfa](https://github.com/ovh/design-system/commit/e77bdfaa2fb0d5064de684f2632605919ec6769e))


### Features

* **doc:** add events & methods guide ([2f5460d](https://github.com/ovh/design-system/commit/2f5460da3d23cc5a741d066647976d0c989397c3))
* **doc:** add more info on accordion is-open state ([75c56f5](https://github.com/ovh/design-system/commit/75c56f593452ddc338204e0188a850cb3f954280))
* **doc:** do not mark defaulted value as required ([8ccca06](https://github.com/ovh/design-system/commit/8ccca060b5e368a1dc17c289440dbe1dc8301845))
* **drawer:** global z-index & drawer size ([8976672](https://github.com/ovh/design-system/commit/8976672c90f67a0ae6bcbccf8c7e33a181af332a))
* **drawer:** init component ([1bebf6c](https://github.com/ovh/design-system/commit/1bebf6cab38973884b3ca5541a87b8087a10b42d))
* **drawer:** vue & react test ([fc29855](https://github.com/ovh/design-system/commit/fc298553348c7858ce7508ae33976c7940cee58a))
* **faq:** replace textual link with ods-link ([bd3bb9f](https://github.com/ovh/design-system/commit/bd3bb9f78546ae6fea507807ef648e5c9bcc2e7b))
* **link:** add ellipsis & part on label ([e71012a](https://github.com/ovh/design-system/commit/e71012ad5627d2832c02efd98dabf37fc327fb5f))
* **link:** add tooltip to ellipsis link ([e95efd2](https://github.com/ovh/design-system/commit/e95efd2b8fc0e935602743dd7bef4c741cfdd225))
* **modal:** width height boundaries ([127143c](https://github.com/ovh/design-system/commit/127143c8b0e16bbcb91c40a18c6d18b2e7d3624d))
* **range:** add ticks props ([816e7a4](https://github.com/ovh/design-system/commit/816e7a4c5d1fd31e2ec03ccfe3a395192a659790))
* **tooltip:** add id & tooltip hover ([4587aaf](https://github.com/ovh/design-system/commit/4587aaf77524510b87d6965e9b144affae96eab1))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [18.4.1](https://ovh.github.io/design-system/v18.4.1/?path=/docs/design-system-changelog--page) (2024-12-10)
[compare](https://github.com/ovh/design-system/compare/v18.4.0...v18.4.1)

### Bug Fixes

* **doc:** add missing feat on 18.4.0 whats new ([6546d17](https://github.com/ovh/design-system/commit/6546d1776f5b6ab67d8f9a04959e90bf5eb75d5f))
* **toggle:** prevent error style to override selection style ([a3fa4dd](https://github.com/ovh/design-system/commit/a3fa4dd75eb3e35f1b1289069cf960e6655d03c6))


### Features

* **ci:** separate wrapper test suites from e2e command ([2fb0f3f](https://github.com/ovh/design-system/commit/2fb0f3f2353b9dff6651635964a74422fcc86d64))
* **tabs:** apply new style ([f356a6d](https://github.com/ovh/design-system/commit/f356a6df06ada1489c793c34a32ca5a2498fe3c9))
* **toggle:** add toggle method + more form example & doc ([4436bda](https://github.com/ovh/design-system/commit/4436bda9e5f1ab8ef98a56bfd7927a1893ed73cd))



[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [18.4.0](https://ovh.github.io/design-system/v18.4.0/?path=/docs/design-system-changelog--page) (2024-12-05)
[compare](https://github.com/ovh/design-system/compare/v18.4.0-alpha.1...v18.4.0)

**Note:** Version bump only for package ods





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [18.4.0-alpha.1](https://ovh.github.io/design-system/v18.4.0-alpha.1/?path=/docs/design-system-changelog--page) (2024-12-03)
[compare](https://github.com/ovh/design-system/compare/v18.4.0-alpha.0...v18.4.0-alpha.1)

**Note:** Version bump only for package ods







[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [18.4.0-alpha.0](https://ovh.github.io/design-system/v18.4.0-alpha.0/?path=/docs/design-system-changelog--page) (2024-11-29)
[compare](https://github.com/ovh/design-system/compare/v18.3.1...v18.4.0-alpha.0)

### Bug Fixes

* **switch:** opacity disabled ([6c2aaf9](https://github.com/ovh/design-system/commit/6c2aaf9c5d1b496ca9a476d6b38b634100cfabd7))
* async function ([d83fdfd](https://github.com/ovh/design-system/commit/d83fdfd0dd1ab04c6f21f7fd180ba7a07befa7f3))
* **checkbox:** emit odsChange with matching checkbox values ([8525df8](https://github.com/ovh/design-system/commit/8525df8642ca34d7ed353478973032f42239523b))
* **checkbox:** update isInvalid on report & check validity ([0c3ff26](https://github.com/ovh/design-system/commit/0c3ff264bec2cf6ae1c12f5201bce879568185a0))
* **datepicker:** allow string for Date props & fix min/max control on doc ([fe58535](https://github.com/ovh/design-system/commit/fe58535a6254212e01389ed989b0c4badcb6f3c2))
* **datepicker:** docs & console ([d068035](https://github.com/ovh/design-system/commit/d068035072ce0e1cf1b3f591aaf735d18a6b45e5))
* **datepicker:** docs error ([cd623c6](https://github.com/ovh/design-system/commit/cd623c680c0e326c15c2721d2acf11efcc9671d0))
* **datepicker:** fixlint ([ed820c0](https://github.com/ovh/design-system/commit/ed820c04328097907682cdffe562dd08d3dcc764))
* **demo:** docs form validity error on console ([5d96dc0](https://github.com/ovh/design-system/commit/5d96dc0116cc98899c1ffa249aa8ca070334c26c))
* **doc:** add validityState on select multiple demo ([f5cf59d](https://github.com/ovh/design-system/commit/f5cf59d5a0fba32d102b2454b4370ed3c09112eb))
* **doc:** prevent technical properties table to extend too much ([09743c9](https://github.com/ovh/design-system/commit/09743c9ddeebb09024352d2a8e5ce90f9283318a))
* **doc:** remove duplicate key on textarea story ([55d1d0c](https://github.com/ovh/design-system/commit/55d1d0c88880570ed45739d834d067e733e8f524))
* **form:** form element infinite loop on setAttributes & mutation observable ([73158a5](https://github.com/ovh/design-system/commit/73158a58edfda46dd1ea029ef9ab83344bdcd515))
* **form:** form element should emit her own odsChange event ([3092b76](https://github.com/ovh/design-system/commit/3092b768a559478804492869e2ada8a918fdb023))
* **form:** update validity state on is-required change ([94785aa](https://github.com/ovh/design-system/commit/94785aab08cdee61811ff3af823fd00ec46d53c1))
* **formElements:** normalize comments & methods ([f3824aa](https://github.com/ovh/design-system/commit/f3824aa2260a9e07c798047ae333e8968e6124c4))
* **formElements:** set all Method public ([5b1406e](https://github.com/ovh/design-system/commit/5b1406ef0db8a25ce5652c2ebc57f9638c1c5c5a))
* **formElements:** update internal validity state on checkValidity & reportValidity ([4dc2c35](https://github.com/ovh/design-system/commit/4dc2c35ae4512b36b1c891e951399f54b3e17385))
* **formElements:** use same stop method on child event ([13ed463](https://github.com/ovh/design-system/commit/13ed4635034922ad3633cf2cf6328277a88a113e))
* **input:** previous value to number ([1531f75](https://github.com/ovh/design-system/commit/1531f7523718c0b2d803e0e27dcd02b9a0eaf263))
* **input:** remove setTimeout ([fe8932b](https://github.com/ovh/design-system/commit/fe8932baa7be6c07d8a9f1338be25a3a69cc0343))
* **input:** set numeric value on input change if type is number ([95830b1](https://github.com/ovh/design-system/commit/95830b1dd7c6970bdf3062517d62469a652ec264))
* **phone-number:** empty string on odsChange event ([da4a77d](https://github.com/ovh/design-system/commit/da4a77d36ba99dc531a1b98d0d9a79280a44aca7))
* **phoneNumber:** fix e2e validity tests ([278f56b](https://github.com/ovh/design-system/commit/278f56bc826448e804bbb770f4f605e85775d360))
* **quantity:** error state & double deletions for emptying input ([4f6d227](https://github.com/ovh/design-system/commit/4f6d22760bbb4394bf057f0e1ab8cd257db8f776))
* **quantity:** previous value type ([438644f](https://github.com/ovh/design-system/commit/438644f0af0a681e5d4ecde75439068ae83aa004))
* **radio:** emit odsChange with matching radio value ([935aef5](https://github.com/ovh/design-system/commit/935aef58f48c7a183401201d2d15c5ef8f005a74))
* **radio:** typo & test command ([81c617a](https://github.com/ovh/design-system/commit/81c617af40e47150d3d8e073ad6d6029f22f0836))
* **textarea:** update isInvalid state on clear/reset call ([dd35877](https://github.com/ovh/design-system/commit/dd35877f6e177f7423c873ff0677b6ac373a5f5f))
* **timepicker:** fix e2e navigation tests ([1e3f6e2](https://github.com/ovh/design-system/commit/1e3f6e22ea05ed35dac93bc73c0c1cc72b3afd4d))
* **toggle:** disabled border color ([9a464d2](https://github.com/ovh/design-system/commit/9a464d2f174f698be90655aec8f9d4edec8efe7e))
* **toggle:** error style ([748aa08](https://github.com/ovh/design-system/commit/748aa08caecd4fc0543e57412bf391ac2e4e75ad))
* **validityState:** emit odsInvalid in internal isInvalid state change & update doc examples ([e6d1801](https://github.com/ovh/design-system/commit/e6d180176c14bfc3fbc3a2168a32380e878f19fc))
* review ([9c9e833](https://github.com/ovh/design-system/commit/9c9e8335bec18ad353f903671c84ef7e5d002cd6))
* **storybook:** use correct parent to check validity & remove content control ([2bb3de9](https://github.com/ovh/design-system/commit/2bb3de95ddbfedfc60975e0e28b3b25276fc16eb))
* **toggle:** box-sizing & display ([df512ca](https://github.com/ovh/design-system/commit/df512ca9e7e757d957ff80568e664f7039ca9105))
* **toggle:** style error ([761607a](https://github.com/ovh/design-system/commit/761607a6cfeda3d8b8d03014015ecbf46d25d529))
* form element variable name ([fc482a7](https://github.com/ovh/design-system/commit/fc482a7d065072dbc4544ddc7f6f3f6ae1949683))
* form element variable name ([0035c51](https://github.com/ovh/design-system/commit/0035c510f6a01ddcbbe58b19f82b4181bb98050e))
* review ([236c1ab](https://github.com/ovh/design-system/commit/236c1ab06f37ae4dce76fd7a82e342f0d59823be))


### Features

* **checkbox:** update validity state on isRequired change ([f787a42](https://github.com/ovh/design-system/commit/f787a428f01ed320f774298f9264d971bff28a40))
* **checkebox:** add validity state ([b35aefa](https://github.com/ovh/design-system/commit/b35aefae5c666ab7645d81568e5057882fdf6314))
* **datepicker:** add is-required watcher ([c28d8ce](https://github.com/ovh/design-system/commit/c28d8cedd2a3e9083964288433c135c8bc1bef9b))
* **datepicker:** add tests about odsChange emit on first render ([bcff8c8](https://github.com/ovh/design-system/commit/bcff8c862c0da60a05cbe7e687cbf9c54be1f748))
* **datepicker:** add validity state ([7bbfdd1](https://github.com/ovh/design-system/commit/7bbfdd151c57994902d2296727ef6135a9add377))
* **doc:** add guide about form ([03d24b8](https://github.com/ovh/design-system/commit/03d24b8ac4a97445d7bdaabaa12d180e21afad2d))
* **doc:** separate validityState in custom control group ([8e4a898](https://github.com/ovh/design-system/commit/8e4a898bbe876483d37deb291997c1ccacaba272))
* **examples:** add react-hook-form example & update formik example ([570a4ac](https://github.com/ovh/design-system/commit/570a4acc5a7dce6f1af0fae1804a3d21a18a8df3))
* **input:** add final form validity ([49ea8ab](https://github.com/ovh/design-system/commit/49ea8ab612ffcdbd88c672755113db2a61c70fae))
* **input:** add search type ([8b46c6b](https://github.com/ovh/design-system/commit/8b46c6b63831067a19a3e919938e4d933965ad0c))
* **input:** add tests about odsChange emit on first render ([af559b0](https://github.com/ovh/design-system/commit/af559b0bdc81786342f45ff30f75ab4603cc47d3))
* **input:** update validity state on isRequired change ([cde1f8a](https://github.com/ovh/design-system/commit/cde1f8a798205f46cd7ee99040770c5ff0d89695))
* **input:** use type enum & manage padding with search and clearable ([78b7ccb](https://github.com/ovh/design-system/commit/78b7ccbcbdb275fe5cd967cdd7dd5b4e6d6302e8))
* **password:** add form validity ([df9e868](https://github.com/ovh/design-system/commit/df9e868bb2849ccff4bd044a4484ec788adf666b))
* **password:** add form validity ([aa6a2cf](https://github.com/ovh/design-system/commit/aa6a2cfb4adcb2582ca878aed2146e090ab89d73))
* **password:** add tests about odsChange emit on first render ([93085eb](https://github.com/ovh/design-system/commit/93085eb9ee0eea8218b988901d363b12ade38a91))
* **phone-number:** add form validity ([551d5dc](https://github.com/ovh/design-system/commit/551d5dc5b6801796eabfd297438fbc886678cd3d))
* **phoneNumber:** add prop customValidityMessage ([7644779](https://github.com/ovh/design-system/commit/7644779e2476f732f6f1398a4669c81f64d056e5))
* **quantity:** add tests about odsChange emit on first render ([475c781](https://github.com/ovh/design-system/commit/475c781352ae70ed49ac018295330c9857450260))
* **quantity:** add validity state ([800882c](https://github.com/ovh/design-system/commit/800882c1e032f461a04ab0f6519660b04d188626))
* **quantity:** add validity state docs ([4874ae5](https://github.com/ovh/design-system/commit/4874ae5d98ec1b6645ca246be87413982b356f6c))
* **quantity:** add validity state docs ([a4bc6da](https://github.com/ovh/design-system/commit/a4bc6daef3c8fded9e08a126479253671a01f05b))
* **quantity:** update validity state on isRequired change ([23e799e](https://github.com/ovh/design-system/commit/23e799ec6064eb4b8d4d27632ce3b4c1dae3e2da))
* **radio:** add validityState ([f11ed4e](https://github.com/ovh/design-system/commit/f11ed4e356dcee260c6c465382f2c8a2b4f27385))
* **radio:** update validity state on isRequired change ([8a74238](https://github.com/ovh/design-system/commit/8a742389ba5628df076ab0319d83b0861ce0bd8b))
* **range:** add example ([31b6f4b](https://github.com/ovh/design-system/commit/31b6f4b61f8d205396f1b7a99ea28d6fcdb9a952))
* **range:** add validity state ([9556943](https://github.com/ovh/design-system/commit/95569434f404861432abf1d804754c8b23139c81))
* **select:** add updateCustomRenderer method in place of watch ([9a18d8a](https://github.com/ovh/design-system/commit/9a18d8a285a0403501ed72adcbc75b9419b5c915))
* **select:** add validity state ([ed9d0d3](https://github.com/ovh/design-system/commit/ed9d0d3df47b350fd40fcc0e0cba3633ce7dcdf0))
* **switch:** add has-error props & remove error state on disabled ([bb52d21](https://github.com/ovh/design-system/commit/bb52d2160d577883c3f975ba580950744a7b2836))
* **switch:** add validity state ([1d5f847](https://github.com/ovh/design-system/commit/1d5f847c161fda1dccadf00ec30a3fb0aa35ab75))
* **switch:** add validity state ([22b8652](https://github.com/ovh/design-system/commit/22b8652c3932c047c4fbd3e5fd7125212e2a3ca4))
* **textarea:** add error state management ([1214318](https://github.com/ovh/design-system/commit/1214318a6f4b6aeffdcd16291cc96dd8f407b73d))
* **textarea:** add tests about odsChange emit on first render ([d566284](https://github.com/ovh/design-system/commit/d56628435cd659b686ae9eee59e1d73128813762))
* **textarea:** add validityState management ([c7aee7d](https://github.com/ovh/design-system/commit/c7aee7df76dc093a6482a9891171c80828fc1569))
* **textarea:** add validityState management ([42cbc3c](https://github.com/ovh/design-system/commit/42cbc3c7d173be11987eb0d5660af935145e16be))
* **textarea:** update validity state on isRequired change ([7171875](https://github.com/ovh/design-system/commit/7171875f050f02a8fff1fcc23017f34b5155daca))
* **timepicker:** add validity state ([a7e73ea](https://github.com/ovh/design-system/commit/a7e73ea832eb5003ae6cd8f4dd29c4f013676c4e))
* **toggle:** add has-error props & remove error state on disabled ([b6423ff](https://github.com/ovh/design-system/commit/b6423ff0ec7d1fab78f137ae39d36d22fd8c102e))
* **toggle:** add validity state ([4c5adbf](https://github.com/ovh/design-system/commit/4c5adbf11e8e4313312b795b9a7e1a024329693d))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [18.3.1](https://ovh.github.io/design-system/v18.3.1/?path=/docs/design-system-changelog--page) (2024-11-21)
[compare](https://github.com/ovh/design-system/compare/v18.3.0...v18.3.1)

### Bug Fixes

* **breadcrumb:** fix separator size as expected in figma ([72cf7f3](https://github.com/ovh/design-system/commit/72cf7f3682a4295502ed5ce4721304fbc160dbd5))
* **modal:** prevent wrong dialog height on safari ([150df6e](https://github.com/ovh/design-system/commit/150df6e2037daeb97b1e77740fffb6e03d7f2f8b))
* **select:** apply style to hovered selected option & expose missing tokens ([5bb0165](https://github.com/ovh/design-system/commit/5bb016541c6eb14e547c3c473c2ba7224c54f231))
* **switch:** use separate command to run e2e tests on CI ([ebf3962](https://github.com/ovh/design-system/commit/ebf396281ad9f6e3a82ac8173a4f7d2a81802008))


### Features

* **button:** use filter icon in icon only example ([acb12a1](https://github.com/ovh/design-system/commit/acb12a168c192a6616c6253640cea54f66223098))
* **icon:** add new icon 'columns' ([4da03d6](https://github.com/ovh/design-system/commit/4da03d6fc01d0517523b20b83fbd269c448d0a19))
* **link:** update hover, focus & visited colors ([7674557](https://github.com/ovh/design-system/commit/7674557b8da31872c414bf1f89326f1a51f9ac0c))
* **text:** add caption preset examples for table & figcaption ([11e1038](https://github.com/ovh/design-system/commit/11e10387e698a7fc3a18880ace1d3dce6638dba3))
* **text:** add id to apply css style in stories ([b7465fa](https://github.com/ovh/design-system/commit/b7465fa4c6b857df2e7a90607f7834f990613e75))
* **text:** change preset caption tag to span ([b993eb0](https://github.com/ovh/design-system/commit/b993eb04a8fc9431c70dab18f7cf27db032d16e2))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [18.3.0](https://ovh.github.io/design-system/v18.3.0/?path=/docs/design-system-changelog--page) (2024-11-05)
[compare](https://github.com/ovh/design-system/compare/v18.2.0...v18.3.0)

### Bug Fixes

* **badge:** use expected border-radius token for badge ([bf68c9c](https://github.com/ovh/design-system/commit/bf68c9ce8902ad7f218ae89bde1ce14717ee1cfc))
* **breadcrumb:** reset is-last attribute on new items setup ([b86f8f2](https://github.com/ovh/design-system/commit/b86f8f2cd95ec24bc6be70229508c8b756528bc0))
* **input:** clean-up datalist on slot change ([51dea32](https://github.com/ovh/design-system/commit/51dea32bed5cfab9ef2981499e77b7561e0f7415))
* **input:** on enter submit form ([3e65773](https://github.com/ovh/design-system/commit/3e65773b2c712d432f67d5a5cbad19d0627a6779))
* **modal:** do not emit close event on unmount ([5ba3acb](https://github.com/ovh/design-system/commit/5ba3acb98829858581224291c079bbf80d7fe5ae))
* **modal:** wrap content slot to prevent flex style application ([dff96da](https://github.com/ovh/design-system/commit/dff96da782062c82643ca2c8658f71e75871fe33))
* **select:** customeRenderer update remove options ([dc771bf](https://github.com/ovh/design-system/commit/dc771bf141f3ccd3d1a3fd4e4d7ba66ce23d1305))
* **select:** disabled on load select ([34fa0a4](https://github.com/ovh/design-system/commit/34fa0a4a0532d405178acc6f746b507657b7a216))
* **select:** slot change options ([f523900](https://github.com/ovh/design-system/commit/f523900da93e9e23231bad80fc1f21f8604c7d1f))
* **select:** test ([53b7a84](https://github.com/ovh/design-system/commit/53b7a84c38d64329b077adbed4f1e5def7f8f741))


### Features

* **breadcrumb:** add part on last item ([18d452f](https://github.com/ovh/design-system/commit/18d452f61403978e5ac2e1f02b54b4c954742b6e))
* **global:** add read-only tokens & apply style to components ([df51f02](https://github.com/ovh/design-system/commit/df51f025c0bac0c7ef718f42a76488150bbce82e))
* **global:** apply ods-button to clipboard, input type components, message & modal ([04f9376](https://github.com/ovh/design-system/commit/04f93762515c9a3b435467244cc530f00869473b))
* **global:** apply readonly color to icons & add control to select ([ef54fc2](https://github.com/ovh/design-system/commit/ef54fc22e8655f065289b2c08328d04fd9643996))
* **global:** re-add cursor pointer in select ([a9006ba](https://github.com/ovh/design-system/commit/a9006ba14942298f4d066e7ee1ea469a4debb6a6))
* **global:** rm datepicker clearable sass var & keep spaces in attr. values ([af5a823](https://github.com/ovh/design-system/commit/af5a823b75f1f5c19c2788ab5a9c051e9a425a90))
* **input:** add native datalist feature ([c24f710](https://github.com/ovh/design-system/commit/c24f7104c29fd112f26a96977c72ac6d836d6537))
* **message:** add dismissible class to manage grid columns ([9a2be2e](https://github.com/ovh/design-system/commit/9a2be2eaa9362e2406bfec4c666dc7716174b20e))
* **message:** add is-dismissible related tests & fix gap issue ([a5156f3](https://github.com/ovh/design-system/commit/a5156f3975939da263a2277c68308157198558e3))
* **message:** add non-dismissible Message ([40c68ff](https://github.com/ovh/design-system/commit/40c68ffc07ef64ab422c65b224c087c0166d52e1))
* **modal:** custom height ton part dialog ([bb4e518](https://github.com/ovh/design-system/commit/bb4e5189c8fd37dcb8e61a293797df88596d2d14))
* **overlay:** add strategy prop to handle fixed context ([a07df4d](https://github.com/ovh/design-system/commit/a07df4d3a7f64e7c50f0c1e10c0898735e86feb4))
* **range:** apply same style to hovered thumb for default & error ([0e21361](https://github.com/ovh/design-system/commit/0e213619222af6e2f9e75e4ba137e7d0dba1a14d))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [18.2.0](https://ovh.github.io/design-system/v18.2.0/?path=/docs/design-system-changelog--page) (2024-10-23)
[compare](https://github.com/ovh/design-system/compare/v18.1.0...v18.2.0)

### Bug Fixes

* **build:** ensure lib new version is added to the bundled documentation ([e15a24f](https://github.com/ovh/design-system/commit/e15a24f7344370a2eb18bdf0f238bdecc4e6d74a))
* **formElements:** inherit input width to allow 100% ([5578b07](https://github.com/ovh/design-system/commit/5578b074e948f680cade4706b44da304dced0968))
* **modal:** prevent odsClose event on unmount if closed ([17e4c4c](https://github.com/ovh/design-system/commit/17e4c4c948558a12151572701fa76c586852a858))


### Features

* **button:** add neutral color ([65a0505](https://github.com/ovh/design-system/commit/65a050593aea11147afdb3c5dc99e6b2c6875f1d))
* **button:** add xs size ([0cf46f8](https://github.com/ovh/design-system/commit/0cf46f869848f39bf5ef4d0bbcb0e5e3d14851b0))
* **button:** review fix ([cd5bdea](https://github.com/ovh/design-system/commit/cd5bdea58dd82e92bb8258439af8af977c72e24a))
* **spinner:** add xs size ([2c7e82e](https://github.com/ovh/design-system/commit/2c7e82e6819aa649ed55689f62d52d872feb5536))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [18.1.0](https://ovh.github.io/design-system/v18.1.0/?path=/docs/design-system-changelog--page) (2024-10-10)
[compare](https://github.com/ovh/design-system/compare/v18.0.0...v18.1.0)

### Bug Fixes

* **breadcrumb:** remove line-height from generic style ([c0b3f9c](https://github.com/ovh/design-system/commit/c0b3f9cd429a19216fabe0bc0eeda85e748720ba))
* **doc:** add enum type value ([caf91ac](https://github.com/ovh/design-system/commit/caf91ac80b13f67ad3b96ff4b2ce14a19ad89039))
* **doc:** order form element stories the same as other components ([f665ece](https://github.com/ovh/design-system/commit/f665eceac9208abf97f8b0a360fc4953dabb32ea))
* **doc:** update v17.2.2 link ([fdc6b23](https://github.com/ovh/design-system/commit/fdc6b236d9992dabc359f822fd21c05e21ccd12a))
* **docs:** fix some typo ([21fa967](https://github.com/ovh/design-system/commit/21fa96709440950044c0027f33c9f05a143a8a4d))
* **docs:** update logo link ([260053d](https://github.com/ovh/design-system/commit/260053d55c99d4adb40c9d507c38102cf277dc84))
* **docs:** update version generator to remove graduated alpha versions ([dbd7ad0](https://github.com/ovh/design-system/commit/dbd7ad063ca74368ee05f5983bd828e10dcae82d))
* **modal:** react testing librairy disconnect callback modal undefined ([6b1729a](https://github.com/ovh/design-system/commit/6b1729a702e1260053bd0f9453007a120af8bdf5))
* **storybook:** update version selector ([a922221](https://github.com/ovh/design-system/commit/a92222112456f02dcf6454a6385ec22f18197fef))
* **style:** enforce font-family inheritance ([106695b](https://github.com/ovh/design-system/commit/106695b333e1c6e6c394ab49e7591df02312e8bf))


### Features

* **button:** can display an icon on the left or right ([274dead](https://github.com/ovh/design-system/commit/274dead44dbfbefe96276f851b68037b930d2454))
* **button:** review fixes ([b7208f4](https://github.com/ovh/design-system/commit/b7208f4932749487ecaf7a9d3065e060e77a6f3a))
* **icon:** add bill + box icons & update globe icon ([d8bf97c](https://github.com/ovh/design-system/commit/d8bf97c4a2cbce1cf63b699ef26597ba60ba763c))
* **link:** can display an icon on the left or right ([9f53ef6](https://github.com/ovh/design-system/commit/9f53ef6ca2e62972ec26d27ac6bd7766a847ec09))
* **phone-number:** set locale fallback to english ([2a333fc](https://github.com/ovh/design-system/commit/2a333fcb3f03cd7126feae006e3a36e7423de429))
* **select:** add specific style to multi-select counter ([bb40e61](https://github.com/ovh/design-system/commit/bb40e612dd867d0f0c0840339d0be78ffe1ed86d))
* **select:** review fix ([8384db5](https://github.com/ovh/design-system/commit/8384db5f437253c2d9c8e047843774a3f0d95022))
* **table:** update header color to neutral-050 ([cca45ce](https://github.com/ovh/design-system/commit/cca45ceff660709d94938035d20e28fa70b19b97))
* **text:** remove native margins from tags p & h* ([51f4e7f](https://github.com/ovh/design-system/commit/51f4e7f84dc9b87088129bdc3773f8bc04f29604))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [18.0.0](https://ovh.github.io/design-system/v18.0.0/?path=/docs/design-system-changelog--page) (2024-08-29)
[compare](https://github.com/ovh/design-system/compare/v18.0.0-alpha.1...v18.0.0)

### Features

* **build:** add gh-pages script ([c5e9d6f](https://github.com/ovh/design-system/commit/c5e9d6f88f60d21373c5ac37d263cd00654a9469))



[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [18.0.0-alpha.1](https://ovh.github.io/design-system/v18.0.0-alpha.1/?path=/docs/design-system-changelog--page) (2024-08-06)
[compare](https://github.com/ovh/design-system/compare/v18.0.0-alpha.0...v18.0.0-alpha.1)

**Note:** Version bump only for package ods







[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [18.0.0-alpha.0](https://ovh.github.io/design-system/v18.0.0-alpha.0/?path=/docs/design-system-changelog--page) (2024-07-30)
[compare](https://github.com/ovh/design-system/compare/v17.2.2...v18.0.0-alpha.0)

### Bug Fixes

* **badge:** fix alphabetical order + add color examples in doc ([c10fca5](https://github.com/ovh/design-system/commit/c10fca586df8ec03edef97ab13cc561760724eef))
* **badge:** remove shape attribute ([bc643c3](https://github.com/ovh/design-system/commit/bc643c32b7748c6880c9792e50ff35b78a4f7ab9))
* **badge:** set official colors ([defebb4](https://github.com/ovh/design-system/commit/defebb4fa58fd237a3aace220e59dc168ff00f52))
* **build:** downgrade conventionnal-changelog ([4ade580](https://github.com/ovh/design-system/commit/4ade580d583a434eaed89d373a9fdb4f331203c3))
* **button:** empty button min width ([00582da](https://github.com/ovh/design-system/commit/00582da5136d72c1461abe8510faf5f18f79dd0f))
* **checkbox:** docs ([1edc3de](https://github.com/ovh/design-system/commit/1edc3de225ccddc857f891a05ebf961735378872))
* **checkbox:** export type event ([c8cbb59](https://github.com/ovh/design-system/commit/c8cbb59200a320b9d30aa7e0860febcb0b941863))
* **checkbox:** order props & scss ([00972d8](https://github.com/ovh/design-system/commit/00972d804267b2bf521143b5b0af8bdefdba5078))
* **checkbox:** reset & clear ([8a307b4](https://github.com/ovh/design-system/commit/8a307b477530c89fd4c8d6cd665ecb30a1e52b8f))
* **checkbox:** reset checkbox & radio ([e8f5047](https://github.com/ovh/design-system/commit/e8f5047a6d2590e7a010343f228ad4844ddbb1ac))
* **ci:** add delay for wrapper tests to avoid network issue on new docker container ([2b94913](https://github.com/ovh/design-system/commit/2b949139fa6b5045f834c8c2349058e79bb84696))
* **datepicker:** fix background color of hover & focus ([2b0cf28](https://github.com/ovh/design-system/commit/2b0cf284cfdf3b293c1e795c2ee6b2417aa93bdb))
* **datepicker:** timezone ([69da3fd](https://github.com/ovh/design-system/commit/69da3fd54878105865036449b6d80353764180e4))
* **doc:** clean & define missing component for the gallery ([1a49984](https://github.com/ovh/design-system/commit/1a499843200957fe089a9154d5d9cfd80610e825))
* **doc:** define components individually on preview loader ([b28a1eb](https://github.com/ovh/design-system/commit/b28a1eb481a1b6823727d4d9f81c6d03d6773551))
* **doc:** handle tuple type ([4787ccc](https://github.com/ovh/design-system/commit/4787ccc2fc4d56a75c26db9417faf1bb856e4ccc))
* **doc:** update wording & typo ([0b32123](https://github.com/ovh/design-system/commit/0b32123984eb59141ff7620e0e09b26bf506735d))
* **doc:** use correct new icons on doc pages ([2fdac1f](https://github.com/ovh/design-system/commit/2fdac1f54a1bb4cf128f54851185bd33d4c97771))
* **file-upload:** align error && update doc ([375bcc2](https://github.com/ovh/design-system/commit/375bcc28f0eab326a92527e1a22714e6ebb7e3fb))
* **file-upload:** update error style ([4ffbd7d](https://github.com/ovh/design-system/commit/4ffbd7db2426ae3f4be4a81070e5ca42c2b0d7e0))
* **form:** add misc fixes & improvments ([8daa730](https://github.com/ovh/design-system/commit/8daa730d2a33c92d6c8bc4a4456ca52d9e399476))
* **modal:** event name in test ([9ea848d](https://github.com/ovh/design-system/commit/9ea848ddb84a19ef15f85d11dc2cde9905c75f50))
* **modal:** replace cross icon name by times & adjust icon font size ([317af3d](https://github.com/ovh/design-system/commit/317af3d6cd247a510f8aef22cc420fae1d9f8f04))
* **pagination:** after rebase pagination event ([c13fec8](https://github.com/ovh/design-system/commit/c13fec8bb5dd586fb3c9d2e5ca382ba83e96d241))
* **phone-number:** add shadow on flag && misc updates ([00bc87d](https://github.com/ovh/design-system/commit/00bc87db2ade7c237f20241be734469248fb04c8))
* **project:** set correct latest version ([c3c87db](https://github.com/ovh/design-system/commit/c3c87db50891e8da601bb89f22ed44ff56f71181))
* **range:** css adjustement ([1a42894](https://github.com/ovh/design-system/commit/1a42894927a2527fb9f4ead96da584c6602bd379))
* **range:** defaultValue & min max change ([4f4d62d](https://github.com/ovh/design-system/commit/4f4d62de3b156ddbf0295007cb98cca546450643))
* **range:** dual value not overtake ([68b49b9](https://github.com/ovh/design-system/commit/68b49b94fb3f14d98e973a8517235cd49347265d))
* **range:** overlap thumb ([053b807](https://github.com/ovh/design-system/commit/053b807aafe86162bdb606575e77f609c3372723))
* **range:** rename folder ([344f3d3](https://github.com/ovh/design-system/commit/344f3d30fab529eec7ebe0030722a3507956c174))
* **range:** step change ([79ef842](https://github.com/ovh/design-system/commit/79ef8428023fe987764ccce4c9f2feb99fc8310a))
* **range:** step change & style ([851204c](https://github.com/ovh/design-system/commit/851204c3ab3f45e0cb973c533b6de03c88001d33))
* **range:** style ([81181f2](https://github.com/ovh/design-system/commit/81181f213cd8126692a92f38e719e9e17f2b2c15))
* **range:** tooltip & max/min change ([94ea8d1](https://github.com/ovh/design-system/commit/94ea8d171b2c97f0067eaa0480052753d05078cf))
* **range:** tooltip doc ([8a5b1d6](https://github.com/ovh/design-system/commit/8a5b1d65c5297c50e63b0480de82da805bb8ad3b))
* **release:** add missing yarn lock update script hack ([99ce78d](https://github.com/ovh/design-system/commit/99ce78d35e4f9386b1a8b9aa63bcbf88fc880e44))
* **release:** add verification script ([cfeffbd](https://github.com/ovh/design-system/commit/cfeffbdb2c49dbde4bde1156ca2d7a1134cd6670))
* **select:** error with disabled ([19711e3](https://github.com/ovh/design-system/commit/19711e36891e6b2ec6017bb4f35911b9a95d5e33))
* **select:** prevent align issue on small width ([246587d](https://github.com/ovh/design-system/commit/246587def4d1fdfa28d2967c102ce1ad59aaf1ce))
* **select:** prevent value to appear behind caret ([3192687](https://github.com/ovh/design-system/commit/3192687548a1e80ceb6e65b81671fb1cbb2fa958))
* **select:** remove useless quote on properties ([75f7294](https://github.com/ovh/design-system/commit/75f7294f1f229f7fa8e3a65a1d88260c41ba9bf8))
* **select:** set color for selected option ([80c5964](https://github.com/ovh/design-system/commit/80c5964c47c8ab355316329dbd99053f3aae5bb5))
* **select:** test fix ([f2cc3a8](https://github.com/ovh/design-system/commit/f2cc3a81e743681de86404852ef7c7c854507c46))
* **style:** add link color mixin & fix misc issues ([af92e03](https://github.com/ovh/design-system/commit/af92e036768e5cca0f9b407a6a6f8ae7aae2e13a))
* **style:** remove z-index on focus mixin ([6183375](https://github.com/ovh/design-system/commit/6183375fdafeba2729e6da2e69e2d13fe6795aec))
* **switch:** add event & keydown handler ([7978bd8](https://github.com/ovh/design-system/commit/7978bd86aed8869dd40e8c974073d761002a48d6))
* **switch:** disabled with checked item ([9365596](https://github.com/ovh/design-system/commit/936559672c715e80408f7e6c2c233c7f3f14b5e8))
* **switch:** e2e test vue & react ([c5ba056](https://github.com/ovh/design-system/commit/c5ba056894aec3e02c3bd20a1fd50c4a6fa72636))
* **switch:** event focus & blur ([26d8fb8](https://github.com/ovh/design-system/commit/26d8fb81b15f654615f795a83ebee9a3f222c61b))
* **switch:** focus visible style ([fa0bf98](https://github.com/ovh/design-system/commit/fa0bf98e8168a3013120c67fe3a64392c538a1d2))
* **switch:** formik dependance ([d7ef4c0](https://github.com/ovh/design-system/commit/d7ef4c06ae605d467abf5bdefd2c44ee4b90b0a5))
* **switch:** improve docs ([5c5a4d2](https://github.com/ovh/design-system/commit/5c5a4d2b126b425498a1a4b7ce4105756a217607))
* **switch:** item expose radio methods ([26d4a60](https://github.com/ovh/design-system/commit/26d4a60eacec29f412fa3753dd2c830b3cddc756))
* **switch:** test react & vue ([48fc876](https://github.com/ovh/design-system/commit/48fc876f6068a86e0d4d770247032158aeef2c7c))
* **switch:** use size variable & remove size fron item ([b4db210](https://github.com/ovh/design-system/commit/b4db21004ce6821861a8b6a07157428bbfef524c))
* **timepicker:** fix e2e tests ([07ca9aa](https://github.com/ovh/design-system/commit/07ca9aa4eb51aa0cf315d29fccfd99ed6699990b))
* add oldValue to all form element ([ef348bc](https://github.com/ovh/design-system/commit/ef348bc7f8299747f2aa0246afae1c1b2d972f29))
* component previous value to null ([838aed8](https://github.com/ovh/design-system/commit/838aed8120e3ac58fde3e98ba9f949d9726f06df))
* component reset & clear event order + focus & null value ([b23f705](https://github.com/ovh/design-system/commit/b23f7052d244d8ef33f7724f0a0c10063bf1995b))
* pagination & copy event name ([7618e58](https://github.com/ovh/design-system/commit/7618e5805c50fddc670e170e90f74d8acb07c7ec))
* rebase ([c4b77f2](https://github.com/ovh/design-system/commit/c4b77f21334ebb7fbf613cacc47a9235ea1b182e))
* **breadcrumb:** update test and events type ([7a85f9f](https://github.com/ovh/design-system/commit/7a85f9f8e07ce94db618c1dd16cb8107425ba58b))
* **button:** enforce hit area to be the same as actual button element ([c065380](https://github.com/ovh/design-system/commit/c065380ada49c7bfd6c6edb2854b54f205369bdf))
* **button:** update state colors ([06c578d](https://github.com/ovh/design-system/commit/06c578dd5331ac414a9fca5be514a61dbea7f8b5))
* **ci:** ensure navigation test passes ([2dfe1a0](https://github.com/ovh/design-system/commit/2dfe1a0b8f94a15acecac00497fed1c215cf827f))
* **clipboard:** display long content correctly ([7114e48](https://github.com/ovh/design-system/commit/7114e48cd61fefb8a681f31c2cf507f569a3c827))
* **clipboard:** prevent button overflow ([5d071b5](https://github.com/ovh/design-system/commit/5d071b522a5d88446551c8beca3f5aa45e1d2c71))
* **code:** enforce button height to be the same as one-line container ([801254a](https://github.com/ovh/design-system/commit/801254a7fd5cca54d62db4f4d61ee271ad10a966))
* **code:** update padding ([0c70c80](https://github.com/ovh/design-system/commit/0c70c80b19bced121a00095ed97d223f7f98cbf9))
* **divider:** add usages changes in migration doc ([5a8fd98](https://github.com/ovh/design-system/commit/5a8fd98aa3e3841dc79510fb7fd782d736074855))
* **divider:** fix & update documentation ([793b0a3](https://github.com/ovh/design-system/commit/793b0a37475e8242be9622f10d90278dc8c20f69))
* **divider:** update migration guide ([681f46d](https://github.com/ovh/design-system/commit/681f46d248addf435ea5fec3c998e007f96cea6c))
* **doc:** add missing button controls ([26d92b1](https://github.com/ovh/design-system/commit/26d92b1090295b30327abfd1487ef6a46eee125d))
* **doc:** clean up demo until better complex example ([87350ef](https://github.com/ovh/design-system/commit/87350efb9d127ceaa6676a5232edc2416e1a19e1))
* **doc:** enforce theme ([25529a5](https://github.com/ovh/design-system/commit/25529a50f6ed428584ed5e11d40c02303968968a))
* **doc:** error on comment undefined ([c9883e5](https://github.com/ovh/design-system/commit/c9883e5e115787523ca064f37dc970de4c3549bc))
* **doc:** remove enum child title ([e7d3178](https://github.com/ovh/design-system/commit/e7d317880a6669953eca61be789010150f44261f))
* **doc:** rename demo custom classes ([7ac8d53](https://github.com/ovh/design-system/commit/7ac8d53058451c52f8704f2176f6e2efc91fedf4))
* **doc:** update link example ([1cd1fbf](https://github.com/ovh/design-system/commit/1cd1fbf4382420fe8dde30091145b24631804701))
* **doc:** use correct badge + typo ([93569ce](https://github.com/ovh/design-system/commit/93569ce477febdb40d1d0f2ba0215a575749cd8f))
* **doc:** use correct Meta arborescence ([97ff357](https://github.com/ovh/design-system/commit/97ff357f4ee83bcdf78e391438bf8a6d10c02664))
* **docs:** handle composed names for zeroheight links ([7377f0b](https://github.com/ovh/design-system/commit/7377f0b4226e178c26f21f84ab0a9886a016a870))
* **e2e:** add dummy component to ensure focus out test works on most setup ([2290685](https://github.com/ovh/design-system/commit/2290685a0ca373491753cd461d825e306ea20193))
* **e2e:** try to smoothen ci components e2e tests run ([3ad059a](https://github.com/ovh/design-system/commit/3ad059ad59399aef904d6440960f2f2a08eee90f))
* **e2e:** try to smoothen ci wrapper test run ([55e7d3a](https://github.com/ovh/design-system/commit/55e7d3a9e9d7e6a92646762a63f1be64aae941b4))
* **input:** css & doc ([dccccef](https://github.com/ovh/design-system/commit/dccccefda00cd2ce34a4f9d523e8920aeed75d21))
* **input:** rebase gitignore ([ad4d6a3](https://github.com/ovh/design-system/commit/ad4d6a3dfc0092a61c527a055f05c1f8a118f81f))
* **input:** review ([0dbf82e](https://github.com/ovh/design-system/commit/0dbf82ed0e120c9b1f43d930286749661feaa770))
* **input:** review ([1e4b54a](https://github.com/ovh/design-system/commit/1e4b54a49c3262947e67161c86dc79e2f6b0f5c6))
* **input:** style actions ([4a1bc1d](https://github.com/ovh/design-system/commit/4a1bc1d51d945e343ddcd6ab025017017f25c784))
* **input:** style with sass variable ([0a62bc7](https://github.com/ovh/design-system/commit/0a62bc74fae6d682eb4b9fc254cda4b1cb09809a))
* **input:** test ci max worker ([f3ed18b](https://github.com/ovh/design-system/commit/f3ed18bd692d3ee5b61eebce4fce5495953db3cd))
* **link:** adapt icon style to icon font ([49365cd](https://github.com/ovh/design-system/commit/49365cd12ae8c719ebf62f094a611e0328eefe39))
* **link:** docs & cursor ([71fb8ac](https://github.com/ovh/design-system/commit/71fb8ac2a037e08dd8bad355a9659ffdf75bc421))
* **link:** docs & stories ([9c5d8c8](https://github.com/ovh/design-system/commit/9c5d8c8f806e9f0b39a61da5704875b7a2706504))
* **link:** docs with new version ([fd15623](https://github.com/ovh/design-system/commit/fd15623302b84b26917a87d2685deef67c87a534))
* **link:** remove icon part ([9a9c521](https://github.com/ovh/design-system/commit/9a9c521b54860266501eebaff039a2ce3adc356b))
* **link:** review ([72db99a](https://github.com/ovh/design-system/commit/72db99adea15dca054cc4c00a6b54d8339dca9b6))
* **link:** test vue ([15f7bda](https://github.com/ovh/design-system/commit/15f7bdadb0f2bb01b16e887c6a566e0f8e2861c7))
* **ods:** forward style correctly to allow [@use](https://github.com/use) usage ([892aa53](https://github.com/ovh/design-system/commit/892aa535be7fdbca08884706d26cb9b9935487c7))
* **ods:** lint test files ([707ec78](https://github.com/ovh/design-system/commit/707ec78664e40efc2e15315091f7fe3a25d27617))
* **ods:** prevent utils transpiled code to be committed ([b5633db](https://github.com/ovh/design-system/commit/b5633db7e86ace7512ab71625e9fc7a387663d6b))
* **overlay:** set specific z-index ([a089136](https://github.com/ovh/design-system/commit/a0891363de937accf3756a01bd017d8892673219))
* **password:** docs & test navigation ([133a30a](https://github.com/ovh/design-system/commit/133a30abd8d3bbadc00d738fc3d4fbc281964cd2))
* **progress:** docs new linkId ([a44e615](https://github.com/ovh/design-system/commit/a44e61535f5da0e3c4e36a008926e4ecf95c0eed))
* **quantity:** e2e file ([5682374](https://github.com/ovh/design-system/commit/568237435a825129042a079b44d53655fc90364f))
* **quantity:** exportparts name ([56642fd](https://github.com/ovh/design-system/commit/56642fd25f163b28e326d62eb2ceae5db3fbcbba))
* **quantity:** review ([6fe59fd](https://github.com/ovh/design-system/commit/6fe59fdbf01358f8753a1448e923b53addaf76c8))
* **radio:** alignment & container height ([b3b2086](https://github.com/ovh/design-system/commit/b3b2086c64c752ea44d4af745d1554f313534fe9))
* **radio:** alignment docs ([a910d7b](https://github.com/ovh/design-system/commit/a910d7ba8c4f247271424049635f1eae72aac56b))
* **radio:** improve docs & typo ([502972c](https://github.com/ovh/design-system/commit/502972c03eb63f75e1ae7e7f52abb3a6d5bbcd95))
* **radio:** migration docs ([712f6ff](https://github.com/ovh/design-system/commit/712f6ffcfe40a2afe77e9d76fde2cb12e62cf2ec))
* **radio:** remove controller ([a5f821c](https://github.com/ovh/design-system/commit/a5f821cace420f85b1f2afc5e7ba7376c453192d))
* **radio:** remove focus style for focus-visible ([f272968](https://github.com/ovh/design-system/commit/f27296840dd1fed7907bcb67984b679ae20411f6))
* **radio:** test e2e ci ([557bbf7](https://github.com/ovh/design-system/commit/557bbf79daeeab4439c72e3da573c71643c396f4))
* **range:** code adjustement ([bf311b5](https://github.com/ovh/design-system/commit/bf311b5ad44d3533add9633890d2251cd3b763ce))
* **range:** not display tooltip when no value ([ca821e8](https://github.com/ovh/design-system/commit/ca821e83800f0149fbc7825a761cea6bcbc36d98))
* **skeleton:** improve documentation ([57730f9](https://github.com/ovh/design-system/commit/57730f96717dc08231e0b5a240b904ca82fdcf9e))
* **skeleton:** inline doc & css mixin ([a5e07f3](https://github.com/ovh/design-system/commit/a5e07f3a9353d469b1df04ce83df066425039b48))
* **spinner:** expose enum values as type instead of keys ([0ead040](https://github.com/ovh/design-system/commit/0ead040dad60e48817d5c555f2d5b407324b6da6))
* **spinner:** remove unused code ([545c098](https://github.com/ovh/design-system/commit/545c0986ed405d7deabaf6f33d573f9a9ef54d6a))
* **style:** prevent multi forward issue ([129114a](https://github.com/ovh/design-system/commit/129114aeece06d528efcc7af896a73744652eedf))
* **tags:** use information css variable instead of primary ([39d4592](https://github.com/ovh/design-system/commit/39d459251b2134ced1e574b6ed6eedad3ab92934))
* **text:** review ([a40bf45](https://github.com/ovh/design-system/commit/a40bf451d8f69fccf46d0eb1f640cef54836f833))
* **textarea:** rename spellcheck && update doc ([85c9aae](https://github.com/ovh/design-system/commit/85c9aaec46675ef7ef738d18019be797b74c931c))
* **theme:** use latest generated token list ([1c662f1](https://github.com/ovh/design-system/commit/1c662f1e0b8b785679e44d43154ae013a5ad4228))
* **themes:** replace some corrupted code fonts ([ff0cecd](https://github.com/ovh/design-system/commit/ff0cecd22d013bb98ef56672ecaa771fd6ae3c10))
* **timepicker:** formatValue ([b8353ca](https://github.com/ovh/design-system/commit/b8353ca1763c73a5d4c47896b88cb2e748fd3d6c))
* **timepicker:** typo + css ([fb5246c](https://github.com/ovh/design-system/commit/fb5246c7e18ee3e7308b37a1ade30e6df159a012))
* **toggle:** review ([2d0f954](https://github.com/ovh/design-system/commit/2d0f954d50004b1bd070a74967a30936d54cb3ba))
* **tooltip:** change fallback color to text instead of primary ([61171a9](https://github.com/ovh/design-system/commit/61171a922b34745cf647cbc3f22b24aef72fd432))
* **tooltip:** fix examples & demo alignment ([4eb6fc3](https://github.com/ovh/design-system/commit/4eb6fc3d89e3363bb1e9ac9f64767cb5ae15689c))
* **tooltip:** use correct type on event emitter ([4a71276](https://github.com/ovh/design-system/commit/4a712768e4eecc419fa3be7af3ed7320cf22aaa3))
* **vue:** wait for server start before running tests ([25232e9](https://github.com/ovh/design-system/commit/25232e964f0252a560b160b765be9ee28d04604a))


### Features

* **accordion:** fix event prevent default for space scrolling ([199c57c](https://github.com/ovh/design-system/commit/199c57c8f341962f952e1a4fc01478f72e47b3b1))
* **accordion:** fix overall styling and focus, remove animations ([3bfa1b5](https://github.com/ovh/design-system/commit/3bfa1b5dca3d9e0a5645a6708c740272e1298d66))
* **accordion:** fix spaces, cursor style, parts, safari & improve code by removing some listeners ([d2750f9](https://github.com/ovh/design-system/commit/d2750f99eeaadd4d1ecfb8450c9acbfb4525b709))
* **accordion:** handle key down & prevent default ([0cf75b2](https://github.com/ovh/design-system/commit/0cf75b283ccb4303f0fe0f0da02d686d0af73cb0))
* **accordion:** implement component ([bccee6c](https://github.com/ovh/design-system/commit/bccee6c6ac246472de0c8ed579106dd4a2c667e9))
* **accordion:** put handleKeyDown as a separate function, switch doc text to span to avoid margins ([e686832](https://github.com/ovh/design-system/commit/e686832abbe1295d57a9c77c5b03f7ae6942de21))
* **accordion:** update icon size ([32369ad](https://github.com/ovh/design-system/commit/32369ad7817be2b916e798a8f89b6893571a0961))
* **accordion:** update icon size & disabled + open state ([99b16bf](https://github.com/ovh/design-system/commit/99b16bffe4c60d8930fa0276eecd975c68e8beb2))
* **badge:** implement component ([bd96c3f](https://github.com/ovh/design-system/commit/bd96c3faac4914f7334afc8556a382b38049265f))
* **breadcrumb:** add aria-current & update separator style ([f1fc685](https://github.com/ovh/design-system/commit/f1fc685f9dabfe5b62b8c94cc1f6192599d95dc1))
* **breadcrumb:** implement component ([6bda3ed](https://github.com/ovh/design-system/commit/6bda3ed281c4cb251ddc95c0eb7b7a3ce50624f8))
* **breadcrumb:** update with latest design info ([e480193](https://github.com/ovh/design-system/commit/e480193f2846a4d2f64434bf05dae9ba8f54a49c))
* **button:** add documentation ([51b5ed6](https://github.com/ovh/design-system/commit/51b5ed62c20da1603e550730e32022bfdb6015f0))
* **button:** add more rendering tests ([49e9293](https://github.com/ovh/design-system/commit/49e9293642375d78e14881d438808e672a2571d8))
* **button:** implement component ([22b4931](https://github.com/ovh/design-system/commit/22b4931c3bb2348ba5ddb6187a7088c590c6c502))
* **button:** update style into separate mixins && clean-up ([6b61316](https://github.com/ovh/design-system/commit/6b6131629b7ea453b35320bbc18cc20d12e6ee48))
* **card:** implement component ([ec30d5f](https://github.com/ovh/design-system/commit/ec30d5fdb86485170df370a5f45054451760d15d))
* **card:** remove wrapper & update documentations and tests ([5dbafc5](https://github.com/ovh/design-system/commit/5dbafc5d45d8a08e5837e905e8f5d1ec297439a9))
* **card:** set className as direct string ([edab630](https://github.com/ovh/design-system/commit/edab6309f1e1167361bb68a0dd39e295958a4b7a))
* **card:** update storybook documentation examples ([59dc71e](https://github.com/ovh/design-system/commit/59dc71e34194c259152d1fdecb052f9d947dc304))
* **cart:** add migration doc ([0321d35](https://github.com/ovh/design-system/commit/0321d354c27a7d0a5ffa27f77fef4a854358892e))
* **clipboard:** add part on tooltip ([19a7f7d](https://github.com/ovh/design-system/commit/19a7f7de0424498403465d71895219398a33454a))
* **clipboard:** implement component ([205fcd2](https://github.com/ovh/design-system/commit/205fcd241326ff01aaaf4e7a79851c027b7c1a3f))
* **code:** implement component ([b8b0911](https://github.com/ovh/design-system/commit/b8b091132c4079a8e122ec9fe94f0bba3cf784cf))
* **content-addon:** add component migration doc ([3b0c48f](https://github.com/ovh/design-system/commit/3b0c48ff0b6080355153832a4cec76122c4db2dd))
* **datepicker:** add today indicator ([90b7bea](https://github.com/ovh/design-system/commit/90b7bea880e829d04673f32b6f8a1f3ef2419d10))
* **datepicker:** implement component ([30b0afc](https://github.com/ovh/design-system/commit/30b0afc122f70c87d5b62adebee795f147f14e3d))
* **dependencies:** bumps stencil to 4.16 ([7d3be5b](https://github.com/ovh/design-system/commit/7d3be5b4c313f6a6cf36e80bf6d27f26458d3472))
* **divider:** implement coponent ([896df6e](https://github.com/ovh/design-system/commit/896df6e0402b42a0ada8310a2339f2d7b8b64bc2))
* **doc:** add search-bar migration doc ([8e377fc](https://github.com/ovh/design-system/commit/8e377fc4cf1903b3c345ea0fe1dafa04a069274b))
* **doc:** change generation doc ([83011d6](https://github.com/ovh/design-system/commit/83011d69533f5e22b6fc8318cf26636facac19e6))
* **doc:** import link & text in unattached mdx ([c0b1a9b](https://github.com/ovh/design-system/commit/c0b1a9b38dbd326531cba4d56ee15630b4beab5b))
* **doc:** replace icon list by link ([0de4440](https://github.com/ovh/design-system/commit/0de44409643610367e0e0e79953134ef62a9cb5e))
* **doc:** update spec generation to handle multiple sub-components ([99c2bbb](https://github.com/ovh/design-system/commit/99c2bbbdfa4e23687e96b39ba83377527f3c92ab))
* **doc:** update with migration files ([d3cfb7a](https://github.com/ovh/design-system/commit/d3cfb7add72f6f1f43d8424c238bfafab5b8a8a2))
* **examples:** add gallery page with mixin usages ([f323a12](https://github.com/ovh/design-system/commit/f323a1237a1c95bc41fe1bb852204205ae5c2940))
* **examples:** update react form examples ([2687545](https://github.com/ovh/design-system/commit/26875457e4bfe499e45ba335200f5f0e6910c1b8))
* **file-upload:** add max-size and more custom labels ([b494e14](https://github.com/ovh/design-system/commit/b494e14f5fd22d7555fa71e216c87787651bb718))
* **file-upload:** hide accept labels if no accept is set ([22d7626](https://github.com/ovh/design-system/commit/22d7626656911907630ae311a318a591a4f2070e))
* **file-upload:** implement component ([8d4edf6](https://github.com/ovh/design-system/commit/8d4edf6755ad89959a4513df7d7b7e0670867c1c))
* **file-upload:** update with latest icon changes ([fc9a762](https://github.com/ovh/design-system/commit/fc9a762cf03f3eb41e0335b70c1e5e1de161847f))
* **flag:** add migration doc ([ae8f036](https://github.com/ovh/design-system/commit/ae8f0368af258ab4754cbc9e4cf30f00dd9bef5d))
* **form-field:** address storybook changes ([2a79f7d](https://github.com/ovh/design-system/commit/2a79f7d3541a796ad1dc98429540037f8bfd2a4d))
* **form-field:** address storybook changes ([83bce01](https://github.com/ovh/design-system/commit/83bce010590f28af4fc27e2bb376ae06388520f3))
* **form-field:** display error and helper messages independently ([29dbc09](https://github.com/ovh/design-system/commit/29dbc09cd22a989b1dac6efe600928c5b730f7ed))
* **form-field:** implement component ([1b7940c](https://github.com/ovh/design-system/commit/1b7940c23946cab94f2515c00623f77a81f24594))
* **form-field:** implement component ([0fc9082](https://github.com/ovh/design-system/commit/0fc9082b63f06d0cde4c9b9a0e7f2a7bc5fbfb11))
* **form-field:** rebase to fix e2e tests ci ([63fdad3](https://github.com/ovh/design-system/commit/63fdad3fdc084c2263371de6b4e7ae97c81a10e9))
* **form-field:** resolve style & storybook ([ecae256](https://github.com/ovh/design-system/commit/ecae2566663cd6085af06be0f95d6354fad2db66))
* **form-field:** resolve style, tests & storybook ([086d085](https://github.com/ovh/design-system/commit/086d085884ea476b4689fa4d2dfecbe023f8a9b7))
* **form-field:** update documentation ([c126c83](https://github.com/ovh/design-system/commit/c126c834afaef54f2ee3a778a470fba1134c9511))
* **icon:** add optimized & renamed icons ([fc0c416](https://github.com/ovh/design-system/commit/fc0c41642014d1616048b350abb238db66bafaf3))
* **icon:** fix select & checkbox icons ([0ab68bf](https://github.com/ovh/design-system/commit/0ab68bf28bccfc66374720023adedd21bdaf4933))
* **icon:** implement component ([b4d27ee](https://github.com/ovh/design-system/commit/b4d27eecc6e859856e29d38a4be71a6a2a809111))
* **icon:** update migration guide & rm todo ([6ad6c7a](https://github.com/ovh/design-system/commit/6ad6c7a19db095a1f700642bb0009f9ebb18e2fb))
* **medium:** implement component ([f226ff9](https://github.com/ovh/design-system/commit/f226ff9c853fd59c96b28e8126c66bd4f3371a22))
* **menu:** add component migration doc ([835a6c9](https://github.com/ovh/design-system/commit/835a6c9713537f21ade4ed074d443118eb429462))
* **menu:** update example to outline btn & add link to doc ([cd4c0eb](https://github.com/ovh/design-system/commit/cd4c0eb0e6abcc59d16af827f947a9b5487e62e4))
* **message:** add command to e2e:ci & alignment fix ([21d5f5f](https://github.com/ovh/design-system/commit/21d5f5ff5f1c05c1be81cf594d145da41660b530))
* **message:** component implementation ([9148991](https://github.com/ovh/design-system/commit/91489913fa2133a52626e886754e1020f63215d7))
* **message:** fix alignment & update doc ([46f6404](https://github.com/ovh/design-system/commit/46f64049a927de8226b3c2354c6073e4982ba7e7))
* **message:** replace wrappers with grid & simplify onKeyUp ([a2cff7e](https://github.com/ovh/design-system/commit/a2cff7e3b1880ab801ae58ca2e7cd8dbd302dcc0))
* **modal:** add a max width to buttons so they overflow to the right if needed ([9a9aaa2](https://github.com/ovh/design-system/commit/9a9aaa25c15b2ab604d5f93a15aec5c732b450df))
* **modal:** add a trigger button to demo story ([ab4421b](https://github.com/ovh/design-system/commit/ab4421b3c809d29a081df4e04aafd0f8c9132106))
* **modal:** add animation mixin, adapt tests and base close method on animationend event ([b7dcf11](https://github.com/ovh/design-system/commit/b7dcf11d71e269a46ca93f909d29070d3d9495c4))
* **modal:** add dialog part & add customCss option in demo ([7c625e7](https://github.com/ovh/design-system/commit/7c625e7075812ef00d9b0a951d7440a88b497399))
* **modal:** add e2e rendering tests to check if isOpen attribute really renders the modal properly ([c8e6bbc](https://github.com/ovh/design-system/commit/c8e6bbcad3245e6dc880175fbd916dff0a49207c))
* **modal:** add flex wrap to actions slot ([cdc9711](https://github.com/ovh/design-system/commit/cdc9711d0e8ddf5fbdc2c70bfd48735c6867270d))
* **modal:** add resetRoot and withResetRoot to a new hook file, apply only once in modal code ([ce52770](https://github.com/ovh/design-system/commit/ce527707a20f413a9a2ff1121dc37ffbe249fcfb))
* **modal:** add runInBand to package json ([993f0ff](https://github.com/ovh/design-system/commit/993f0ff3ce0ece3db38dc2b0f93b2c82ee3cdebd))
* **modal:** add test for react with a button ([e274249](https://github.com/ovh/design-system/commit/e274249f6eb9c2195582135d2282633da6a1b09b))
* **modal:** change example name from Dismissible to Not Dismissible ([13411ae](https://github.com/ovh/design-system/commit/13411aee194273ff202392a802a167a138798d6a))
* **modal:** change type to HTMLElement ([d9b77b6](https://github.com/ovh/design-system/commit/d9b77b613865f40349f05226cef3176d26046ffb))
* **modal:** fix alphabetical order in migration doc ([37d5c8b](https://github.com/ovh/design-system/commit/37d5c8bc497c53d43f9cf7d270a4adac2ca55687))
* **modal:** fix e2e navigation test ([101065b](https://github.com/ovh/design-system/commit/101065b7d7c6afe04c5a88cbeba90a86323b8d9b))
* **modal:** fix e2e navigation tests for CI ([0763540](https://github.com/ovh/design-system/commit/0763540df1c98cc1a6e8b1218eec48927629875f))
* **modal:** fix e2e rendering test typo ([0c690db](https://github.com/ovh/design-system/commit/0c690db06a43c20c573af1947f0907224591b7f0))
* **modal:** fix linters ([d538eb0](https://github.com/ovh/design-system/commit/d538eb046ebe002a55332fbba21f6206488bf1d9))
* **modal:** fix overflow hidden issues and add an e2e test ([e260276](https://github.com/ovh/design-system/commit/e2602763237a5230cee56558d9838871f0506129))
* **modal:** fix react & vue e2e tests by adding a delay ([c7ceb25](https://github.com/ovh/design-system/commit/c7ceb25e1a5c4079d4f58b66fb4c03ff35d4e416))
* **modal:** fix storybook controls ([81e459c](https://github.com/ovh/design-system/commit/81e459c5c98dc707613388c4c72812d830d2fa3c))
* **modal:** fix storybook stories ([ea46244](https://github.com/ovh/design-system/commit/ea46244f56d7efec86e6b67c1fd0d7b5473bd551))
* **modal:** fix storyboook issues when switching from demo to docs ([dd482db](https://github.com/ovh/design-system/commit/dd482db774620e9f94817b32a55a1fa4c392fdfd))
* **modal:** fix vue e2e tests by updating the example alongside the test ([265bfca](https://github.com/ovh/design-system/commit/265bfcaabad7069ef82f33c527b6633f83d65ae5))
* **modal:** implement component ([4b65d3b](https://github.com/ovh/design-system/commit/4b65d3b3558f288a80a980189690182854fb90c2))
* **modal:** improve code, order & fix class names ([91c4b7d](https://github.com/ovh/design-system/commit/91c4b7de37969e27f56c581047ae7636dc2177c7))
* **modal:** improve react ods-text presets ([4f847a3](https://github.com/ovh/design-system/commit/4f847a3585a8d9e41d96662d578454f8b64ded3f))
* **modal:** init component ([e2ea3a5](https://github.com/ovh/design-system/commit/e2ea3a5c70307592b1bbbbef787db9bde047be12))
* **modal:** manage body overflow with SCSS rather than JS ([43afb8e](https://github.com/ovh/design-system/commit/43afb8e6b77b1250f497d7f823b0032ef0a2ecb3))
* **modal:** remove useless code & improve react test ([e79e262](https://github.com/ovh/design-system/commit/e79e2628e8e79d1b386020261ef220a08152ff73))
* **modal:** remove useless imports ([bae6222](https://github.com/ovh/design-system/commit/bae6222f3d1fd8ba8d11f210f8b5c8704f8026f4))
* **modal:** remove z-index ([be60b48](https://github.com/ovh/design-system/commit/be60b484c799be47a04f14cba8b07ede79f5945b))
* **modal:** set a 1rem gap in actions ([f3b536f](https://github.com/ovh/design-system/commit/f3b536f625de79f39e6c95c5dc7f6bc478c1ca4c))
* **modal:** set a fixed backdrop color to avoid chromium issues ([05cf1bb](https://github.com/ovh/design-system/commit/05cf1bb91e36d07533327d3cbb82acfaac0f03b3))
* **modal:** set onClick to one liner for dialog element ([f8561c5](https://github.com/ovh/design-system/commit/f8561c5a97ff98ff3f93d372cf5353103c1c9c13))
* **modal:** simplify vue test & fix alphabetical order of Modal in Storybook ([032ae9f](https://github.com/ovh/design-system/commit/032ae9f5e6221cf5380b51d9e174f2ba3ea63cc7))
* **modal:** update storybook demo to not dismissible ([87e2d8f](https://github.com/ovh/design-system/commit/87e2d8f2d1e4e5a470fc49cf627b733ba33b4fa6))
* **modal:** update test label to "its default value" ([39dee25](https://github.com/ovh/design-system/commit/39dee257c8c4402d39e52af325b662485bb6bd8b))
* **ods:** remove generated file from vcs ([8695d95](https://github.com/ovh/design-system/commit/8695d952a8322d6b313be81267599ee144917d87))
* **overlay:** add shadow on arrow tip ([f263d7c](https://github.com/ovh/design-system/commit/f263d7c3e936a1b3eedd805e1286278b32d2fcfd))
* **pagination:** code improvement and total pages/items stabilisation ([126d0f1](https://github.com/ovh/design-system/commit/126d0f1612f4022456c992b714af05a52bed8a9d))
* **pagination:** fix build issues ([a465275](https://github.com/ovh/design-system/commit/a4652759f8ff7ec314bf8f6576c58229394959dc))
* **pagination:** fix focus issues on page keyup and address global code improvements ([af1620b](https://github.com/ovh/design-system/commit/af1620bdfb02e58409ca2ac31d45c160f34349f1))
* **pagination:** fix linters ([bb5c07c](https://github.com/ovh/design-system/commit/bb5c07c1fefdf96456fe5c582bf2db088c696b79))
* **pagination:** fix linters ([83a4d27](https://github.com/ovh/design-system/commit/83a4d277f9c636b0bd558be79add0618d7e19f16))
* **pagination:** fix tooltip issue ([38f533e](https://github.com/ovh/design-system/commit/38f533ea5c685cafb225f3240417263b527d1327))
* **pagination:** fix vue tests ([f173935](https://github.com/ovh/design-system/commit/f173935ee4ff7de70d9984a06d44fd48848f81cd))
* **pagination:** implement component ([d4c4f37](https://github.com/ovh/design-system/commit/d4c4f375d947097f39d64ac1a1ce9cb706c16896))
* **pagination:** improve global code quality by removing magic numbers & adding tests ([9c5e451](https://github.com/ovh/design-system/commit/9c5e451afe0e0bf168e737defee61cda4a1b2a2a))
* **pagination:** improve new pagination method and remove useless code ([58ce14b](https://github.com/ovh/design-system/commit/58ce14bc0cd041893b5917494c31d49696fd7fce))
* **pagination:** improve storybook story names & add a story with slots ([16b2d4f](https://github.com/ovh/design-system/commit/16b2d4fe82ec8966581a7b4690920d399ed6ebf6))
* **pagination:** move code to controller & improve global code quality, replace min and max ([73d85f8](https://github.com/ovh/design-system/commit/73d85f8e20cb7bb16a8ba9c69ecc6b99682b961e))
* **pagination:** remove code duplicates & improve array declaration in controller function ([95943a7](https://github.com/ovh/design-system/commit/95943a7438148da41af3395fb4174d1bbe6bde27))
* **pagination:** remove test logic, declare constants & remove useless scss file ([839172a](https://github.com/ovh/design-system/commit/839172aa8d2dbdd3b0eb7c142288d9a30014212c))
* **pagination:** set methods to private, remove useless functions/magic numbers & improve styling ([9413102](https://github.com/ovh/design-system/commit/9413102d76972b532f13a33530e929b792252c7e))
* **pagination:** styling corrections ([003271a](https://github.com/ovh/design-system/commit/003271a31df7e3970542dab75c810380677a86e8))
* **pagination:** update component lifecycle by playing with the display rather than re-renders ([c560404](https://github.com/ovh/design-system/commit/c56040455703a806005216de7a0e86487a29b064))
* **pagination:** update documentation ([fdd4ada](https://github.com/ovh/design-system/commit/fdd4adac050e5e045deeac891b3451625485ca4b))
* **phone-number:** add missing locales & validation script ([b79c6a1](https://github.com/ovh/design-system/commit/b79c6a16adfcc288b54e2d1d40a0e1fa1d4d662c))
* **phone-number:** implement component ([d248a9b](https://github.com/ovh/design-system/commit/d248a9b925e208886435744ea48fcc3d26a7d2c2))
* **phoneNumber:** update flag style ([43cc43a](https://github.com/ovh/design-system/commit/43cc43a98dcf08f387bb2625c0d2a2433bbc7b92))
* **popover:** implement component ([5186bc0](https://github.com/ovh/design-system/commit/5186bc03079974f7baa7d5d6eb3d40f2648a2709))
* **quantity:** on readonly disabled button ([103c42e](https://github.com/ovh/design-system/commit/103c42e50b180151f029adbfcccdcca30bee1ce6))
* **radio:** add reset methods ([ad9684f](https://github.com/ovh/design-system/commit/ad9684fe007802eab3794a6176a55d41edf60d7c))
* **scripts:** update component generator ([5d8caec](https://github.com/ovh/design-system/commit/5d8caece16ff0a2cae8fbedbc4a0a7795a72ba0a))
* **scripts:** update generator with latest doc changes ([4472aa6](https://github.com/ovh/design-system/commit/4472aa63163491749728f6722da8307014bac078))
* **select:** implement component ([5194e3a](https://github.com/ovh/design-system/commit/5194e3a5b60177b6d86f60fc642244518706367c))
* **spinner:** remove inline attribute ([fb2fd24](https://github.com/ovh/design-system/commit/fb2fd24b8317d84ff0a4f13b9bb159b2e391e32b))
* **spinner:** update attr && add migration doc ([3b25c17](https://github.com/ovh/design-system/commit/3b25c17fe2b6827325068f94e3b7cb7c202794a5))
* **spinner:** update design with latest info ([93b2848](https://github.com/ovh/design-system/commit/93b28483798011ffadbf2cb06527855740dfd49b))
* **src:** prevent generated stencil files to be commited ([c76288e](https://github.com/ovh/design-system/commit/c76288e59d931c77dcc0e88a3f2aa196b8502bde))
* **storybook:** add component DocNavigator ([b372362](https://github.com/ovh/design-system/commit/b372362016c6b50734daa48bf861d6b4603d6011))
* **storybook:** add CustomCss stories for style customization doc ([2aedc68](https://github.com/ovh/design-system/commit/2aedc68ad4677c4234d4ee382082b0a344afd27e))
* **storybook:** add fonts globally to Storybook ([53ae01e](https://github.com/ovh/design-system/commit/53ae01e42ad9ef608d99c5863d07d16b16641445))
* **storybook:** centralize doc in storybook only ([4754ff5](https://github.com/ovh/design-system/commit/4754ff5bbf8020471090c56f8b27c0eab3ba9141))
* **storybook:** exclude decorator & review fixes ([e4bdb3c](https://github.com/ovh/design-system/commit/e4bdb3c4558bfbba6094b66b82aa5cefb8d6b0f6))
* **storybook:** fix removed badge color & break line in migration guide ([e34c7ba](https://github.com/ovh/design-system/commit/e34c7badf69c6ab5707d5e09e5826fa4570a396c))
* **storybook:** replace overview by default for icon canvas ([cc9b507](https://github.com/ovh/design-system/commit/cc9b507a38e9e6390e0e95a819176e87e96fa08f))
* **storybook:** replace warning icon name by an existing one ([b789f50](https://github.com/ovh/design-system/commit/b789f507a65b2b4bebb392679ac84e42cea5fdd3))
* **storybook:** tooltip doc & stories ([234debf](https://github.com/ovh/design-system/commit/234debf248da10a7b92a57fc4df27d7626664de4))
* **storybook:** upgrade to storybook v8 ([1239967](https://github.com/ovh/design-system/commit/123996723ccd63eb74d354f62f594c7c33fcf7da))
* **style:** add lint on ods/src/style ([2fe8ff8](https://github.com/ovh/design-system/commit/2fe8ff8afdc7aede34d83157d6b3a4d4303d79f6))
* **style:** use common focus mixin ([3484013](https://github.com/ovh/design-system/commit/3484013ead0a8dc445d99efb2988b8744d0c2fb9))
* **switch:** add react example with formik ([91b25ba](https://github.com/ovh/design-system/commit/91b25bae8bfd942c9c22fa72a123a176b69111b3))
* **switch:** fix lint ([df02467](https://github.com/ovh/design-system/commit/df024678f69e4b1a55a50e20280bea9c7bd51286))
* **switch:** focus on switch and not item ([07e9afe](https://github.com/ovh/design-system/commit/07e9afe31cb33b2f59cfe59522fc7b77ceba5d46))
* **table:** implement component ([f133420](https://github.com/ovh/design-system/commit/f1334209821bd4c41b380cb186e86da105370bfe))
* **tabs:** implement component ([cf96de6](https://github.com/ovh/design-system/commit/cf96de64a088b3f02ae62dae54bb60335c823b02))
* **tabs:** manage horizontal overflow ([a0cb984](https://github.com/ovh/design-system/commit/a0cb98480ff09c8f7bce1bd4ee3c0bd6fd5d4355))
* **tag:** implement component ([6e50d3b](https://github.com/ovh/design-system/commit/6e50d3b21d92813cfb0ab18912a25d2f5cc28e98))
* **tag:** increase icon size and add ellipsis ([44de498](https://github.com/ovh/design-system/commit/44de498bca1646369af845151a4fec05bc1eb0c7))
* **tags:** remove shape attribute ([2765387](https://github.com/ovh/design-system/commit/276538739c7d03ac9e16b8052e5007881f9f2dac))
* **tags:** remove sm size ([35745bf](https://github.com/ovh/design-system/commit/35745bf7da38a6f3b5dd3a923db8831b0e9ef66a))
* **tags:** remove variant attribute ([8253305](https://github.com/ovh/design-system/commit/8253305ba43c4f8a6e53ce272a4f6313ff0d25ed))
* **textarea:** implement component ([5ccf404](https://github.com/ovh/design-system/commit/5ccf404bb45ac4673592e307774016efd8428e66))
* **themes:** add fonts ([ea972a5](https://github.com/ovh/design-system/commit/ea972a57330eeeed43f0c1499d4ec5e12c04fc76))
* **themes:** update generated tokens ([543eefe](https://github.com/ovh/design-system/commit/543eefe1acfdf017c29aaad3d108627479f73bdb))
* **tooltip:** add shadow dom selector & events & fix listener on disconnect ([b6f37cb](https://github.com/ovh/design-system/commit/b6f37cb48eb78f85839d416ed190bb0ce6268db4))
* **tooltip:** implement component ([25a43d3](https://github.com/ovh/design-system/commit/25a43d304a27f365a13227513e4565e327e8245d))
* **tooltip:** update documentation ([e27f270](https://github.com/ovh/design-system/commit/e27f270d3486a54a4c3aca2ffb92ad5d74e90951))
* **vue:** add wrapper e2e test app ([e3054e8](https://github.com/ovh/design-system/commit/e3054e80b38148e7e11d1bfc4a245af4581c2f31))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [17.2.2](https://ovh.github.io/design-system/v17.2.2/?path=/docs/design-system-changelog--page) (2024-05-21)
[compare](https://github.com/ovh/design-system/compare/v17.2.1...v17.2.2)

### Bug Fixes

* **button:** add test in react ([c7c5be3](https://github.com/ovh/design-system/commit/c7c5be3262ba860b7c73f829a1ee7415e59e6c9e))
* **button:** add test to check handleclick not called when disabled ([6b07285](https://github.com/ovh/design-system/commit/6b0728516715ef2bbd1efa8ff20742ef2bd19371))
* **button:** disable pointers events on disabled ([b15a409](https://github.com/ovh/design-system/commit/b15a409b2ab6804d71ebc2e721a28abc970d038a))
* **button:** prevent click on disabled for older browser version ([ea9ee09](https://github.com/ovh/design-system/commit/ea9ee09672dd6c6780d9bc91ac2a26b895cb0a81))
* **button:** remove margin & padding to prevent click event outside of the component ([6540b7c](https://github.com/ovh/design-system/commit/6540b7c75dd0d217dc90310725899c2c0af85d21))
* **radio-button:** change border width ([1c0b13d](https://github.com/ovh/design-system/commit/1c0b13d86dc8c4c2d1c275f5ae6c3d17384a68bd))


### Features

* **radio-button:** add xs size ([a74cbc5](https://github.com/ovh/design-system/commit/a74cbc5e7884646fe114344ed6715e4d7f516c76))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [17.2.1](https://ovh.github.io/design-system/v17.2.1/?path=/docs/design-system-changelog--page) (2024-03-19)
[compare](https://github.com/ovh/design-system/compare/v17.2.0...v17.2.1)

### Bug Fixes

* **clipboard:** fix surface background color ([3a1878e](https://github.com/ovh/design-system/commit/3a1878e8f93807c00072fbdbc7a22043c185ae80))
* **menu:** add comment to inform about the use of important ([8c8507a](https://github.com/ovh/design-system/commit/8c8507ae884276773f709253ae4d7bb41a5f7de3))
* **menu:** force min height in style instead of CDK ([143d4ac](https://github.com/ovh/design-system/commit/143d4ac0fc70d9b6914599206c007ac4ed6b2d86))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [17.2.0](https://ovh.github.io/design-system/v17.2.0/?path=/docs/design-system-changelog--page) (2024-03-15)
[compare](https://github.com/ovh/design-system/compare/v17.1.0...v17.2.0)

### Bug Fixes

* **clipboard:** add test for no content slot ([fd9a174](https://github.com/ovh/design-system/commit/fd9a174b92ace11aa34351227544815223197842))
* **clipboard:** add warn when message slot not defined ([0815fe4](https://github.com/ovh/design-system/commit/0815fe475bda3f060543d72f9bd0162f55ecea7b))
* **clipboard:** aff check with text content for tooltip ([29b353f](https://github.com/ovh/design-system/commit/29b353f1c49bdcd4cc7ba85057cc625cc1881190))
* **clipboard:** fix tooltip close delay ([2849fb0](https://github.com/ovh/design-system/commit/2849fb0c42955fcee2568e7aaa2df9d76ee404e4))
* **clipboard:** lint ([5c6f557](https://github.com/ovh/design-system/commit/5c6f557cf71742696041585cb52c6bfb8c80a97b))
* **clipboard:** message undefined when slot not defined ([7eeafc5](https://github.com/ovh/design-system/commit/7eeafc53a35c8236a27ab32447105dac416e54d6))
* **datepicker:** remove selector variant from style ([807c4f7](https://github.com/ovh/design-system/commit/807c4f7ac2f7ca299fd4ccf265a894b7bd084b6b))
* **datepicker:** safari styles ([bc4f243](https://github.com/ovh/design-system/commit/bc4f2435387bb1eae5275bd8fb7e1d692baf3c8a))
* **datepicker:** set days to 2 letters ([bdfaa79](https://github.com/ovh/design-system/commit/bdfaa795aed2cf47c86c324a4f718c661bffce58))
* **datepicker:** surface border color in error ([02a3d47](https://github.com/ovh/design-system/commit/02a3d47f29704ce838eb30ef68eeffc9c02047f5))
* **input:** button focus visible ([f556680](https://github.com/ovh/design-system/commit/f5566809f01df314aca20f446dedb2daaa0e517b))
* **input:** clearabed button focusabled on disabled ([1600a5e](https://github.com/ovh/design-system/commit/1600a5ec986f18955bd7b86e1b9f63bd60558423))
* **input:** order tabindex ([9170668](https://github.com/ovh/design-system/commit/91706680e29262b1d6c3f67a3e5f63c6327b37a9))
* **link:** fix multiple active color on safari ([11c8a21](https://github.com/ovh/design-system/commit/11c8a21a04f780c7081bc53d9a6c619ab5f35158))
* **link:** multiple active states on safari ([7ccfe69](https://github.com/ovh/design-system/commit/7ccfe69a8cd815f84ced5f09113688a6e6dc879e))
* **modal:** change width value on breakpoint ([3e7aeba](https://github.com/ovh/design-system/commit/3e7aeba0f2cb54b4fe57fff3bd9b6797893de656))
* **modal:** fix styles and dont use media breakpoint ([3eaf7f4](https://github.com/ovh/design-system/commit/3eaf7f4e562b00920f949510a383073e6a126666))
* **modal/popover:** fix scrollbar overlay ([1c22ff4](https://github.com/ovh/design-system/commit/1c22ff497f2030d6eb4a8ebd1428afa34db7894a))
* **modal/popover:** keep content inline for modal ([1ec9602](https://github.com/ovh/design-system/commit/1ec960297f2319f263784d86c54202139e0a673d))
* **modal/popover:** overflowing surface ([0c5d298](https://github.com/ovh/design-system/commit/0c5d298be87509aa680ac1ef6d6b2cd7674de5cd))
* **modal/popover:** overflowing surface ([f33385c](https://github.com/ovh/design-system/commit/f33385c76c31025cb30c3c8e3cf0628d3afee0f1))
* **pagination:** display pagination with page ender 2 ([a78d5d2](https://github.com/ovh/design-system/commit/a78d5d2e6126a49dcdd4412cd7fa437f41170eac))
* **pagination:** fix e2e tests ([0250635](https://github.com/ovh/design-system/commit/0250635b9896c9a1eaca9ffd56fa0ac9b1cc6f08))
* **pagination:** forbid defaultCurrentPage values below 1 or above total pages ([4fff9d1](https://github.com/ovh/design-system/commit/4fff9d1cb7b42df65d59255a1f0cf4dad85689fa))
* **pagination:** hide navigation when totalitems is inferior to itemsPerPage ([6d4343b](https://github.com/ovh/design-system/commit/6d4343b8ad24c2ef1b887cb6e30a63db763c3e21))
* **phone-number:** event on type ([9882236](https://github.com/ovh/design-system/commit/9882236367d321f5cdc28122acbe75f7ebce1d50))
* **quantity:** fix storybook doc and demo to add default variant ([d33e305](https://github.com/ovh/design-system/commit/d33e305f30e3bb87e9632c7d5df33481bf886045))
* **search-bar:** lint ts ([0dd161f](https://github.com/ovh/design-system/commit/0dd161f0c94741f9c14c6d1604cf8487d5b5499b))
* **searchbar:** emit submit event on enterkey on input ([95750a8](https://github.com/ovh/design-system/commit/95750a81a352e82417da26a3832c72664f89766c))
* **searchbar:** fix test unit ([cab347f](https://github.com/ovh/design-system/commit/cab347f18d308ceeab2b11010447b5e2da0783be))
* **table:** column width on large screens on Firefox ([f405ca4](https://github.com/ovh/design-system/commit/f405ca421af9d3f456e5bd32a3e009b59a3e1498))
* **table:** fix build and doc ([700c313](https://github.com/ovh/design-system/commit/700c31306c91fc94730ff8673d1f8be4e5d8ff0f))
* **textarea:** add style for disabled ([b187eb6](https://github.com/ovh/design-system/commit/b187eb66179e567d8cdccd7ad796288991984482))
* **textarea:** change style to be like osds-input ([8bdd3a6](https://github.com/ovh/design-system/commit/8bdd3a6369ff4ea39efdaa647e88e8c62a82f07f))
* **textarea:** lint style ([9de6610](https://github.com/ovh/design-system/commit/9de6610ca69ff074c591733413b12c75e8613537))
* **tile:** fix animation on safari ([265c704](https://github.com/ovh/design-system/commit/265c7042cf88421d80e18c21906028c92748c1fe))
* **tile:** fix style of checking state in safari ([72fee99](https://github.com/ovh/design-system/commit/72fee99f6057ee8004be4be0bc71822192c0f272))


### Features

* **input:** focus on inpt after clear ([97579f6](https://github.com/ovh/design-system/commit/97579f65c3f8653e786196662ad181459b660636))
* **input:** selectable icon input ([520e746](https://github.com/ovh/design-system/commit/520e7466e55b0f3fe2ddf9c1e8ac1d124c497cd9))
* **pagination:** create defaultCurrentPage attribute, remove current & update tests ([b7ad13c](https://github.com/ovh/design-system/commit/b7ad13ccdeae0f259b9ca08895dd8543b67c41d8))
* **pagination:** display arrows ([c4408b2](https://github.com/ovh/design-system/commit/c4408b296ca3425cb51b9a14f86551b9f46450dd))
* **table:** initial commit ([c400d37](https://github.com/ovh/design-system/commit/c400d37ca00f5b2dad6701eb4087907d8c29969a))



[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [17.1.0](https://ovh.github.io/design-system/v17.1.0/?path=/docs/design-system-changelog--page) (2024-02-09)
[compare](https://github.com/ovh/design-system/compare/v17.1.0-alpha.2...v17.1.0)

**Note:** Version bump only for package ods





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [17.1.0-alpha.2](https://ovh.github.io/design-system/v17.1.0-alpha.2/?path=/docs/design-system-changelog--page) (2024-02-08)
[compare](https://github.com/ovh/design-system/compare/v17.1.0-alpha.1...v17.1.0-alpha.2)

**Note:** Version bump only for package ods





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [17.1.0-alpha.1](https://ovh.github.io/design-system/v17.1.0-alpha.1/?path=/docs/design-system-changelog--page) (2024-02-06)
[compare](https://github.com/ovh/design-system/compare/v17.1.0-alpha.0...v17.1.0-alpha.1)

**Note:** Version bump only for package ods







[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [17.1.0-alpha.0](https://ovh.github.io/design-system/v17.1.0-alpha.0/?path=/docs/design-system-changelog--page) (2024-02-05)
[compare](https://github.com/ovh/design-system/compare/v17.0.3...v17.1.0-alpha.0)

### Bug Fixes

* **lint:** use correct config ([fbb9713](https://github.com/ovh/design-system/commit/fbb9713ffd33c74dea1790b9b134c735942725de))
* **modal:** add tests for disconnectCallback ([04ee656](https://github.com/ovh/design-system/commit/04ee65695dbdba13fba9424c28799b6a014b1348))
* **modal:** close on disconnect ([8655b3c](https://github.com/ovh/design-system/commit/8655b3cb2d59909d6faadbcc045149349893076c))
* **pagination:** fix TS linters ([d2a5379](https://github.com/ovh/design-system/commit/d2a5379e19aa4e4f482d6d3e9607171037e92fd1))
* **tile:** end slot position when there is no start slot ([3a25c67](https://github.com/ovh/design-system/commit/3a25c6770ef1db209dea51b1cc0050c7878e9ef2))
* **tile:** fix position for chrome ([10c9432](https://github.com/ovh/design-system/commit/10c9432ac80a236697115bbecb36fa1e0d621391))
* **tile:** set grid-area for chromium ([2256bd6](https://github.com/ovh/design-system/commit/2256bd64e76fe187b3675a3d33f8c91336672da3))


### Features

* **datepicker:** add form integration ([1120d85](https://github.com/ovh/design-system/commit/1120d8516d305738b6a75f24ebe94664b1687f9e))
* **doc:** add Canvas tag to all components & disable shortcuts ([22e47ab](https://github.com/ovh/design-system/commit/22e47ab4fb20d54b8033558a221f265f5b2e997b))
* **doc:** dark background when contrasted is true ([bd014be](https://github.com/ovh/design-system/commit/bd014be575ea48028b10becc8bce3d106bafd9f0))
* **doc:** fix misc. feedback review ([41ca17d](https://github.com/ovh/design-system/commit/41ca17dc14583be638fce2b08ff3ac90a6d74008))
* **doc:** rework usage guidelines & add slots ([941559a](https://github.com/ovh/design-system/commit/941559a82d642d2a353fa9cf9e97ba6fe277b1ff))
* **doc:** test Preview ([c0c7bef](https://github.com/ovh/design-system/commit/c0c7bef38b5fd010b55e3d4d3ee853693170ffa1))
* **form-elements:** add missing events ([4a37bc5](https://github.com/ovh/design-system/commit/4a37bc558b41c3415fd5e006da4b46f9e1389798))
* **input:** add form integration ([50fdcfa](https://github.com/ovh/design-system/commit/50fdcfa43ca51e6d278c315a090a8fd888929d5a))
* **pagination:** add defaultItemsPerPage attribute ([512c11d](https://github.com/ovh/design-system/commit/512c11d1bdbdce22c3cd9fd2e96547eab7beb0c7))
* **pagination:** address changes ([f9112fe](https://github.com/ovh/design-system/commit/f9112fe4b6a8c9a11955d6e4b00f826ef18503aa))
* **pagination:** address changes ([1c39b36](https://github.com/ovh/design-system/commit/1c39b36f3d80c128e10c647d5473c8b516715afa))
* **pagination:** address changes ([e5ed5b8](https://github.com/ovh/design-system/commit/e5ed5b83ec728a576af072e02dbe79f879c43513))
* **pagination:** address changes ([f861003](https://github.com/ovh/design-system/commit/f86100346cd1d205c0294890239df53831af91f6))
* **pagination:** address changes ([bab3bdd](https://github.com/ovh/design-system/commit/bab3bddc6305e47e158b98e2f1f88a755784b379))
* **pagination:** address changes & fix storybook ([ec84674](https://github.com/ovh/design-system/commit/ec84674eb65bf1a213acae23d68e8d9cd8258b39))
* **pagination:** rebase ([9929597](https://github.com/ovh/design-system/commit/992959733459d4e05480081a38ef320f36ecae54))
* **password:** add form integration ([05f396d](https://github.com/ovh/design-system/commit/05f396d830b72e3fe5481ea2f753120e60d07301))
* **phone-number:** add form integration ([eda5b17](https://github.com/ovh/design-system/commit/eda5b17f6ef7c9e815623567c4e96c349da05e57))
* **quantity:** update formatting ([6c4f421](https://github.com/ovh/design-system/commit/6c4f4216a9930c0086b1d4ca4445ff1e7890c8c9))
* **range:** add form integration ([57412bf](https://github.com/ovh/design-system/commit/57412bf0e869f8b720079fc287c3c8f2000bf5fa))
* **select:** add form integration ([62fa493](https://github.com/ovh/design-system/commit/62fa4934a361aa4741fb43d1a4c2f172a446b3b1))
* **textarea:** add form integration ([5751632](https://github.com/ovh/design-system/commit/5751632f05028fdc2f9df61c0055506c84938af3))



[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [17.0.3](https://ovh.github.io/design-system/v17.0.3/?path=/docs/design-system-changelog--page) (2024-01-31)
[compare](https://github.com/ovh/design-system/compare/v17.0.3-alpha.1...v17.0.3)

**Note:** Version bump only for package ods





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [17.0.3-alpha.1](https://ovh.github.io/design-system/v17.0.3-alpha.1/?path=/docs/design-system-changelog--page) (2024-01-31)
[compare](https://github.com/ovh/design-system/compare/v17.0.3-alpha.0...v17.0.3-alpha.1)

**Note:** Version bump only for package ods







[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [17.0.3-alpha.0](https://ovh.github.io/design-system/v17.0.3-alpha.0/?path=/docs/design-system-changelog--page) (2024-01-29)
[compare](https://github.com/ovh/design-system/compare/v17.0.2...v17.0.3-alpha.0)

### Bug Fixes

* **quantity:** fix arrow showing in safari ([e826c42](https://github.com/ovh/design-system/commit/e826c4236d79ace3153d3421d5ef29d0fce41075))
* **radio:** fix log issue in radio button story ([3610d3c](https://github.com/ovh/design-system/commit/3610d3c206e803161a80757ca514b4fe6e7be243))
* **radio-group:** fix log error in storybook ([0d54745](https://github.com/ovh/design-system/commit/0d54745c07e3e12c85cc3519edbe282d2c83b633))
* **tile:** rounded border on safari ([915acfd](https://github.com/ovh/design-system/commit/915acfdfc33fd4b3dbb24c79ad549494d5f120c2))
* **toggle:** auto adapt slot container when content is too long ([74ddb45](https://github.com/ovh/design-system/commit/74ddb45f50e053b9039f91a8aad4f819b410debf))
* **toggle:** fix toggle shrink when slot are too big ([ae65809](https://github.com/ovh/design-system/commit/ae65809804f8a759b3805c689863f53d94a21f9f))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [17.0.2](https://ovh.github.io/design-system/v17.0.2/?path=/docs/design-system-changelog--page) (2024-01-18)
[compare](https://github.com/ovh/design-system/compare/v17.0.1...v17.0.2)

### Bug Fixes

* **chip:** prevent generated files to be commited && clean unused files ([723d08b](https://github.com/ovh/design-system/commit/723d08b47b45e061fa09524f4ce8e3cee1ab05c5))
* **components:** prevent generated files to be commited && clean unused files ([e4fdb6c](https://github.com/ovh/design-system/commit/e4fdb6cf35a50023579a5c16d7a398eef4cfac4d))
* **doc:** update tsconfig used ([e308069](https://github.com/ovh/design-system/commit/e308069048e94706223a5695cd09991b13f83cf2))
* **menu:** fix double click behaviour ([50a17cc](https://github.com/ovh/design-system/commit/50a17ccf63150a6442e97dcf78abdd0798997a62))
* **menu:** fix tests ([774eda5](https://github.com/ovh/design-system/commit/774eda5d8517abde9c434f67cb30242423ae50aa))
* **modal:** add class to body to hide overflow ([f0c079a](https://github.com/ovh/design-system/commit/f0c079a348328f82162c63a13315f93dc9ac93f0))
* **modal:** add key behaviour on storybook and close button ([e1e3e1f](https://github.com/ovh/design-system/commit/e1e3e1f8a8381682784d10be03216db81a84399e))
* **modal:** addressing changes ([07e2e60](https://github.com/ovh/design-system/commit/07e2e6042f4ce6027ecc1481c6355e55223c10e3))
* **modal:** change button key behaviour to dispatch click ([ba71bea](https://github.com/ovh/design-system/commit/ba71bead537601c80c2c838f6fe12da3d6dde737))
* **modal:** fix position when trigger is not centered ([1a520d4](https://github.com/ovh/design-system/commit/1a520d4402a00390d2a1038f3b99960123329d5d))
* **modal:** hide overflow when modal is opened automatically ([16d236c](https://github.com/ovh/design-system/commit/16d236c819026acd4839113181d6ce1e56351312))
* **modal:** inputs are shrunk ([1fd9016](https://github.com/ovh/design-system/commit/1fd9016cba9a48d8c7ae51019fd40feb930bc004))
* **modal:** prevent scroll when modal is open ([e72a018](https://github.com/ovh/design-system/commit/e72a018233656c9aee2674d163056b11e4757037))
* **tabs:** add accessibility tests ([82b3e5d](https://github.com/ovh/design-system/commit/82b3e5d943675144b5059dcb7d2c748477a4048d))
* **tabs:** add behaviour of keys arrow ([b44b79e](https://github.com/ovh/design-system/commit/b44b79e4f874ffea8a7b0f010e5cab99bcd81a41))
* **tabs:** change focus with key arrow ([006d4f6](https://github.com/ovh/design-system/commit/006d4f63d6b3abf2220ef2389f3670b61d397e16))
* **tabs:** fix controller test ([6a20fac](https://github.com/ovh/design-system/commit/6a20fac837052d4976ff8d829b039b57b172e084))
* **tabs:** fix handleArrowKey func when no tab are active ([6c70007](https://github.com/ovh/design-system/commit/6c70007b7ae7b05ccf6b64dd82e31f53436bdcab))
* **tabs:** fix handlearrowkey test ([1e1eb3d](https://github.com/ovh/design-system/commit/1e1eb3dd70bd055341f869d6298bef763b29feda))
* **tabs:** fix tests ([7a959d6](https://github.com/ovh/design-system/commit/7a959d66b8a2ef5f3e28d413cc302f6d48b6d7c7))


### Reverts

* Revert "fix(modal): add class to body to hide overflow" ([cbf47f8](https://github.com/ovh/design-system/commit/cbf47f8a73e9f741b65fe38690ae8520795a83d4))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [17.0.1](https://ovh.github.io/design-system/v17.0.1/?path=/docs/design-system-changelog--page) (2024-01-15)
[compare](https://github.com/ovh/design-system/compare/v17.0.0...v17.0.1)

### Bug Fixes

* **button:** order correctly css props ([798d1ad](https://github.com/ovh/design-system/commit/798d1adb36e4d794a1fd357be654b38f355583c3))
* **checkbox-radio-buttons:** fix reviews ([e60803c](https://github.com/ovh/design-system/commit/e60803cff5f8877e7d916143e0c2d2ba9601f9c0))
* **checkbox-radio-buttons:** fix slots display to align smaller texts vertically ([c539787](https://github.com/ovh/design-system/commit/c539787b9de88ed5e70a4f06fa5d8872113731ff))
* **pagination:** adding e2e tests ([7fb92e8](https://github.com/ovh/design-system/commit/7fb92e8484fd24e15a2d4aae2496bbcf1dd65b79))
* **pagination:** goes out of bounds ([9384a95](https://github.com/ovh/design-system/commit/9384a95bb76b68b89a9c27b3aab37b830227cd4a))
* **pagination:** goes out of bounds ([420405b](https://github.com/ovh/design-system/commit/420405bcb95f8f14f9beb23d5291e62f0c4f4e7d))
* **pagination:** improving e2e tests ([1ef6aa4](https://github.com/ovh/design-system/commit/1ef6aa454304ea2544baa038d5297da45e69fd61))
* **theme:** fix font-weight import in 600 ([4fe489d](https://github.com/ovh/design-system/commit/4fe489dfb0cbbdd7289ef24f2d72abde16d26295))
* **theme:** fixing fonts on Safari ([b72fb78](https://github.com/ovh/design-system/commit/b72fb78110ddb6218cfd961326213b5676b1af96))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [17.0.0](https://ovh.github.io/design-system/v17.0.0/?path=/docs/design-system-changelog--page) (2024-01-02)
[compare](https://github.com/ovh/design-system/compare/v16.6.0...v17.0.0)

### Bug Fixes

* **app:** resolve release conflicts && fix doc-api generation ([8d9eb6e](https://github.com/ovh/design-system/commit/8d9eb6e76a3f321a0984e1bc56df43ecc3cd30f5))
* **ci:** disable components-ovh && fix components dependency to ensure build order ([9da5056](https://github.com/ovh/design-system/commit/9da505667b9a2e9a23eb797221f11de29671118b))
* **ci:** ensure components.d.ts file is present ([f8cfd84](https://github.com/ovh/design-system/commit/f8cfd84a83fdf66379419cb8df40454870c46033))
* **core:** config version ([adb8464](https://github.com/ovh/design-system/commit/adb8464f6d92300642802d629344d98f0793c08f))
* **datagrid:** improve documentation ([0a05892](https://github.com/ovh/design-system/commit/0a058926eeecfffa9fbea73dad72efd50596faae))
* **datagrid:** improve documentation ([717349a](https://github.com/ovh/design-system/commit/717349aadfd3d46b7f7ccaba563b8f6ea7208d9c))
* **datagrid:** overflowing elements ([c28c054](https://github.com/ovh/design-system/commit/c28c0549fcb958ec17206501ff48b652d7e5541f))
* **datagrid:** overflowing elements ([4404b48](https://github.com/ovh/design-system/commit/4404b4894e43076537b04534698751186b1cb48b))
* **datepicker:** add explicit component dependency ([6d9cef7](https://github.com/ovh/design-system/commit/6d9cef7c409ab8f53339d650e9f3e3480220b3af))
* **doc:** add missing define on menu story ([cfb4bd9](https://github.com/ovh/design-system/commit/cfb4bd97faadad61062351be42bbfd4c01ac6aae))
* **doc:** fix typo ([befc995](https://github.com/ovh/design-system/commit/befc99545d644ffa9377c61fffcceb0190635d93))
* **doc:** rm useless slotting in menu usage ([59ba550](https://github.com/ovh/design-system/commit/59ba5500a8cacdbbebb06662e2fddf4d18b81f9c))
* **doc:** update install doc with new arch ([ab0e6dc](https://github.com/ovh/design-system/commit/ab0e6dc0e367b310889923ac6e194d34151e41b7))
* **menu:** safari ellipsis ([823bf12](https://github.com/ovh/design-system/commit/823bf120b7f7459f5813f9ab8861eae20502bf67))
* **modal:** change overflow to allow ocdk-surface correct display ([136db3f](https://github.com/ovh/design-system/commit/136db3f2450c993ba13d3ccede4fb0040e2fd4f1))
* **stencil:** generate bundled components && fix datagrid components declaration ([fa64b1b](https://github.com/ovh/design-system/commit/fa64b1b5d06ee7f402285a3a345e5e952c80b6a3))
* **stencil:** use correct plugin order ([446422b](https://github.com/ovh/design-system/commit/446422beee7c65d5148e50ca6f5c15de1b32722c))
* **tabs:** change margin to padding to handle hover ([aa83601](https://github.com/ovh/design-system/commit/aa83601462623b6c95e7ee7e011688f258ede7c8))
* **tooltip:** remove useless test and fix closeSurface call ([f15f4d6](https://github.com/ovh/design-system/commit/f15f4d6e9508ba8523a63c812529a250c1fd3e3f))


### Features

* **components:** generate updated docs ([62e1526](https://github.com/ovh/design-system/commit/62e1526fac078550b08f83d100611b7499d13312))
* **doc:** fix message e2e tests ([1dabcb2](https://github.com/ovh/design-system/commit/1dabcb20ea42e0ddf4825f1928c0e8501a9880b2))
* **doc:** fix wrong imports ([bf49826](https://github.com/ovh/design-system/commit/bf49826df13ba525cae9b99f70a5ac6e8758594b))
* **doc:** move added usage files to new archi folders ([32be333](https://github.com/ovh/design-system/commit/32be333f41a8469530abe791ca0277d944941943))
* **doc:** storybook misc fixes & new features ([2bba058](https://github.com/ovh/design-system/commit/2bba0584e89eaf38aa53fc1a97adfcfae58ea4fa))
* **examples:** add examples project to test ODS integration internally ([76d2a36](https://github.com/ovh/design-system/commit/76d2a364560821c91fed48bd5c10ea2ea7c8fb1e))
* **pagination:** add odsPaginationItemPerPageChanged on itemPerPage change ([1233a3d](https://github.com/ovh/design-system/commit/1233a3d320b04824858921eff57e59736cfeb616))
* **scripts:** update component generator for new arch ([bc4141d](https://github.com/ovh/design-system/commit/bc4141d42d1ccd49eb35a68a896a0e9bf67caca0))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [16.6.0](https://ovh.github.io/design-system/v16.6.0/?path=/docs/design-system-changelog--page) (2023-12-13)
[compare](https://github.com/ovh/design-system/compare/v16.5.0...v16.6.0)

### Bug Fixes

* **breadcrum:** add link complement argument ([641002e](https://github.com/ovh/design-system/commit/641002ed60a3eabd2a47a855a41396c909567e95))
* **breadcrumb:** add event click on item ([1da94ef](https://github.com/ovh/design-system/commit/1da94efa07c64724bb9c72ebcaaad2ed558c675a))
* **breadcrumb:** generation doc ([8c84f69](https://github.com/ovh/design-system/commit/8c84f69dabb10db88dcc593c42a4fafedea941f3))
* **breadcrumb:** ref type ([ae98d6e](https://github.com/ovh/design-system/commit/ae98d6e09026dc5011144c2c12ce55db4f9d5074))
* **button:** fix position of end when there is no start slot ([3e2bdd0](https://github.com/ovh/design-system/commit/3e2bdd04cf523e065f0aa1628d93442b03c847b1))
* **core:** enum ods html anchor element rel ([1f6e1a0](https://github.com/ovh/design-system/commit/1f6e1a02e54918a346afb2093b2cf60b42dc63e5))
* **datagrid:** elements cutoff ([4276beb](https://github.com/ovh/design-system/commit/4276beb6b240aacad5cbc69090513617d88a40ab))
* **datagrid:** fix linter ([83ccc56](https://github.com/ovh/design-system/commit/83ccc56b8eb9cd9c95da946c164d8918991c4914))
* **datagrid:** improve storybook ([653fc37](https://github.com/ovh/design-system/commit/653fc37028dff0f22eb0b6302b50ae7d993e08e9))
* **global:** add missing packages to ods-components ([#302](https://github.com/ovh/design-system/issues/302)) ([0f94ce1](https://github.com/ovh/design-system/commit/0f94ce162d177d2c3c8b340727c1491380ff3bf4))
* **pagination:** event payload & watch total pages ([4aedd79](https://github.com/ovh/design-system/commit/4aedd79cbf93fb1246a3b4d2bb43a0aeb7ef9a4b))
* **phone:** show flag on local env ([3816ddc](https://github.com/ovh/design-system/commit/3816ddc26946d7da092a4dd9dcb51465e0bdf610))
* **phone-number:** fix flag shadow in select ([e433e9b](https://github.com/ovh/design-system/commit/e433e9b1d7a6d5b5807061e010a09651fa539b9a))


### Features

* **chip:** add odsChipRemoval event ([41aa1dd](https://github.com/ovh/design-system/commit/41aa1dd4714ddc5b1bc3833d4fc24aa5482db597))
* **chip:** add odsChipRemoval event ([7ac1257](https://github.com/ovh/design-system/commit/7ac12578ac9197da06986907fb02b7baba73c290))
* **chip:** add odsChipRemoval event ([5c82f10](https://github.com/ovh/design-system/commit/5c82f106fae0bc14817f9d6b99adade0502a677d))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [16.5.0](https://ovh.github.io/design-system/v16.5.0/?path=/docs/design-system-changelog--page) (2023-11-24)
[compare](https://github.com/ovh/design-system/compare/v16.4.0...v16.5.0)

### Bug Fixes

* **datagrid:** row change & storybook ([#288](https://github.com/ovh/design-system/issues/288)) ([1bb506e](https://github.com/ovh/design-system/commit/1bb506eec9f33101258214eca00e94211d300283))
* **modal:** switch to dialog element ([#290](https://github.com/ovh/design-system/issues/290)) ([92900be](https://github.com/ovh/design-system/commit/92900be0a01aa4dbc4b474c20404ffa72975ab7a))
* **phone-number:** flag height  ([3cc09b9](https://github.com/ovh/design-system/commit/3cc09b900816d9fe8484196986f8d069207dc4f5))
* **select:** observable for label change ([#284](https://github.com/ovh/design-system/issues/284)) ([272075b](https://github.com/ovh/design-system/commit/272075bed0008b96a3623eb6cbb0f64f98d168ff))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [16.4.0](https://ovh.github.io/design-system/v16.4.0/?path=/docs/design-system-changelog--page) (2023-11-16)
[compare](https://github.com/ovh/design-system/compare/v16.3.2...v16.4.0)

### Bug Fixes

* **phone-number:** oldValue undefined ([8098e22](https://github.com/ovh/design-system/commit/8098e22a51f3416ec8c5dfc4f81f7b896fb84f34))
* **phone-number:** trigger event ([9104220](https://github.com/ovh/design-system/commit/9104220e0a959d53841c457ac27d6055ab4b7630))
* **storybook:** add missing value on release list ([1e6a59f](https://github.com/ovh/design-system/commit/1e6a59fc6ec2b9e2447da07855df82a57368e8d3))


### Features

* **datagrid:** component MVP ([#225](https://github.com/ovh/design-system/issues/225)) ([8156c4c](https://github.com/ovh/design-system/commit/8156c4c45fe4da5007f9e27d295707e348689d4b)), closes [#280](https://github.com/ovh/design-system/issues/280)
* **scripts:** add component generator ([53f552c](https://github.com/ovh/design-system/commit/53f552c34da10f600ebabaf3e963950537c59138))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [16.3.2](https://ovh.github.io/design-system/v16.3.2/?path=/docs/design-system-changelog--page) (2023-11-13)
[compare](https://github.com/ovh/design-system/compare/v16.3.1...v16.3.2)

### Bug Fixes

* **accordion:** add test ([121eaf3](https://github.com/ovh/design-system/commit/121eaf3b8996f70731bb4b9838d5e9f73089a454))
* **accordion:** dont open when disabled ([200e5c7](https://github.com/ovh/design-system/commit/200e5c707e52578c19b305d8b0faddf8479d1db1))
* **phone-number:** input event send when type on input ([#277](https://github.com/ovh/design-system/issues/277)) ([4795eb9](https://github.com/ovh/design-system/commit/4795eb954ace2ccaadc67e679f55b8c4ddbfac80))
* **quantity:** change value onblur to be valid with step ([155f675](https://github.com/ovh/design-system/commit/155f67579437aca50cb094d03806394d644cc5b9))
* **quantity:** fix test and calculation ([e03cf0b](https://github.com/ovh/design-system/commit/e03cf0b58d98bfdfe57c368ded2f2dee082a2924))


### Features

* **accordion:** add disabled to story ([c294f36](https://github.com/ovh/design-system/commit/c294f366e33539ce994b53d5b5f1aced30ca1985))
* **accordion:** disable focus when disabled ([f30e237](https://github.com/ovh/design-system/commit/f30e2372ebfa5c2d6779164ffb895e4023283657))
* **medium:** adding react and vue examples ([cff4418](https://github.com/ovh/design-system/commit/cff4418f669f0a81e061b15432f81a7c11ca4ce6))
* **medium:** adding react and vue examples, update CHANGELOG.md ([a3372f6](https://github.com/ovh/design-system/commit/a3372f6f372c3216a26cdafd8d766a58f09dd970))
* **medium:** fixing story and unused code ([5cf52ad](https://github.com/ovh/design-system/commit/5cf52ad589d61396ed9d166fbb74bade67a15d3f))
* **medium:** init component ([7c64f8c](https://github.com/ovh/design-system/commit/7c64f8c4a9839d8d35802b644a641a0d418f9e73))
* **medium:** refactoring after review ([fd805a9](https://github.com/ovh/design-system/commit/fd805a9950f415fad9dda0f5857b24406a83154a))
* **medium:** refactoring after review ([528d0ce](https://github.com/ovh/design-system/commit/528d0ce3900c94a5312c038df815b5471e2462f5))
* **modal:** add event on open and close ([51f16c6](https://github.com/ovh/design-system/commit/51f16c699435aa8cde52ed211c18b2aa64f48563))
* **tile:** do screenshot in one page only ([10a5461](https://github.com/ovh/design-system/commit/10a54612f9180430521f9af5076b9217e95c20bc))


### Reverts

* Revert "feat(medium): adding react and vue examples" ([978dab5](https://github.com/ovh/design-system/commit/978dab5b21d0659f96589502d254da7d63ad3dd8))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [16.3.1](https://ovh.github.io/design-system/v16.3.1/?path=/docs/design-system-changelog--page) (2023-11-07)
[compare](https://github.com/ovh/design-system/compare/v16.3.0...v16.3.1)

### Bug Fixes

* **datepicker:** hideSibligsMonthDays on update datepicker ([c2b0bf1](https://github.com/ovh/design-system/commit/c2b0bf12c82f0e4c2524f20c4b5af5d170306ebf))
* **datepicker:** rename methods ([ef002c9](https://github.com/ovh/design-system/commit/ef002c992d15e34d00aa053931708c25ceaa3978))
* **select:** shift tab now focus trigger on first ([ffa43c4](https://github.com/ovh/design-system/commit/ffa43c448f6285e9b7b4ed77ee5452e046700d11))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [16.3.0](https://ovh.github.io/design-system/v16.3.0/?path=/docs/design-system-changelog--page) (2023-11-02)
[compare](https://github.com/ovh/design-system/compare/v16.2.1...v16.3.0)

### Bug Fixes

* **build:** prevent weird Stencil issue regarding types generation ([3c505d4](https://github.com/ovh/design-system/commit/3c505d459112b963c3b7544ef046f61e28d60644))
* **button:** not ghost variant on circle button ([fd04b92](https://github.com/ovh/design-system/commit/fd04b921cc1d940433929846d205f4adf634dd61))
* **button:** remove circle ghost ([bcc58ad](https://github.com/ovh/design-system/commit/bcc58adf69bdb90fd1a66530b5360cd6f465ca45))
* **datepicker:** close picker when select date ([6c06d99](https://github.com/ovh/design-system/commit/6c06d991dcbcd49516be4ace3be157aa881fd74b))
* **datepicker:** has focus on click input ([b9b74ce](https://github.com/ovh/design-system/commit/b9b74ce3b496cacb8dad2797f3e84e8166396ff6))
* **datepicker:** navigation on hidden sibling days ([f8cf480](https://github.com/ovh/design-system/commit/f8cf4809da6415b32726b32ece9205c12cf60a22))
* **datepicker:** show thers mouth day ([ad71794](https://github.com/ovh/design-system/commit/ad7179462fd8a90a557222d3d9de0bb22bac607b))
* **datepicker:** typo show siblingd mouth days & test ([4259ec1](https://github.com/ovh/design-system/commit/4259ec1d907ce254c1a73ba07968f7c1aec031c6))
* **doc:** put back specific doc commands ([442af61](https://github.com/ovh/design-system/commit/442af61b9f292a192920885c7b5c56056d345710))
* **flag:** fixing display on Safari browser by adding default width and height ([498708c](https://github.com/ovh/design-system/commit/498708c18b01f10b5ab9e0840062f82be850815f))
* **flag:** import type first ([dc83440](https://github.com/ovh/design-system/commit/dc8344055a1bd6b5e7edfd7a8376107cb86a4cd1))
* **flag:** rebasing on master and autofixing eslint errors ([60275a9](https://github.com/ovh/design-system/commit/60275a9a1eb52fe891fc4dbfc4200be443aff9e6))
* **icon:** review ([6fd43b9](https://github.com/ovh/design-system/commit/6fd43b9a82aa9cb2b8177e5608dc66c923ad9d04))
* **icon:** screenshot timeout ([461c099](https://github.com/ovh/design-system/commit/461c099a3b810a6b9c66e943bd7f03c6d92944cf))
* **menu:** fixing story ([55f3a2a](https://github.com/ovh/design-system/commit/55f3a2a55c6b64d01a60577f5b796b324ab0ac56))
* **menu:** replace initialized element with getter ([7671901](https://github.com/ovh/design-system/commit/7671901c27aca209a153f8f7365f964db4a5ebce))
* **nenu:** test icon class ([c323d59](https://github.com/ovh/design-system/commit/c323d598e20c6978de200ea9c553ed70873c5653))
* **project:** put back codeowners ([5268601](https://github.com/ovh/design-system/commit/52686016b0b25acc23ebff522f602fb4a9ad642f))
* **select:** fixing display on Safari browser by adding 100% width to inner div ([331440a](https://github.com/ovh/design-system/commit/331440acad96e7130bcc560e40e19d27bf571b11))
* **textarea:** fixing display on Safari browser by adding width and box-sizing ([6441f20](https://github.com/ovh/design-system/commit/6441f209b1afc15e45b05871d471a381e6440a80))
* **tile:** fixing display on Safari browser by adding flex properties ([89e0a8b](https://github.com/ovh/design-system/commit/89e0a8b372cc323ab75139e38020a51ae29bee56))


### Features

* **icon:** apply lint rules ([bdfc2c3](https://github.com/ovh/design-system/commit/bdfc2c327c25295300cab9c37a40e9043ee486e3))
* **lib:** upgrade to Stencil 4.7 && add clean command ([aa7e165](https://github.com/ovh/design-system/commit/aa7e1655efa370f49e4ef60660c0d09b5d2c3b2f))
* **linter:** fix lint errors on text component ([e0f3c92](https://github.com/ovh/design-system/commit/e0f3c92a02d619cf695e945f8f036cc1cf0019af))
* **linter:** fixing dependency ([ce7655d](https://github.com/ovh/design-system/commit/ce7655d54e4c36209bafb2436c04e8d99e78d55b))
* **linter:** fixing errors ([9181a5a](https://github.com/ovh/design-system/commit/9181a5aabec4130e9500077e6ef8b8686b48863a))
* **linter:** fixing import sorting with plugin ([30e25a9](https://github.com/ovh/design-system/commit/30e25a92719325168f3f7135d07fb5aaf207b044))
* **linter:** fixing object curly spacing ([f59b24a](https://github.com/ovh/design-system/commit/f59b24a35758adf554262a2755f0340d92a137d7))
* **linter:** fixing react example build by ignoring eslint errors ([151effc](https://github.com/ovh/design-system/commit/151effc12844cca00a9099dc936c24a355af6ea7))
* **linter:** update eslint config with rules, plugins and reporter ([a722500](https://github.com/ovh/design-system/commit/a72250081e9fb10c47729212eafba84707a19166))
* **linter:** update eslint config with rules, plugins and reporter ([7587b0f](https://github.com/ovh/design-system/commit/7587b0f1d0cf16e704052f63c10f995e2cc12c55))
* **linter:** updating config for import/order (type first), import spaces ([d586677](https://github.com/ovh/design-system/commit/d58667792db248bab2bb7c55ca3f057cdfe7d571))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [16.2.1](https://ovh.github.io/design-system/v16.2.1/?path=/docs/design-system-changelog--page) (2023-10-18)
[compare](https://github.com/ovh/design-system/compare/v16.2.0...v16.2.1)

### Bug Fixes

* **ci:** disable screenshot tests until reworked ([6cd906a](https://github.com/ovh/design-system/commit/6cd906af48a955b25cd5f59a17de7fff3a54c764))
* **datepicker:** addressing changes ([9af539b](https://github.com/ovh/design-system/commit/9af539b9d35a8e138c6781827add8299e39e1582))
* **datepicker:** addressing changes ([d94b053](https://github.com/ovh/design-system/commit/d94b053fe001b736a43964eb4ae39a586af7d45f))
* **datepicker:** addressing changes ([0836d0b](https://github.com/ovh/design-system/commit/0836d0baa36a13936fc4bbd4196f315a328a539d))
* **datepicker:** addressing changes ([13c7aae](https://github.com/ovh/design-system/commit/13c7aae7cb8fc7973de9d26f91a95b5e8ef40639))
* **datepicker:** fix exports ([e0d5a13](https://github.com/ovh/design-system/commit/e0d5a1347649a2407d51cdac9d45ba494038be53))
* **env:** removing undesirable package-lock.json file ([7598b81](https://github.com/ovh/design-system/commit/7598b819c7cee2cc29749d0ef3b1f63257426e62))
* **modal:** closed in Storybook on window location change ([50d5c86](https://github.com/ovh/design-system/commit/50d5c860f5b4c4f93028d66331198d855374faae))
* **modal:** disable broken test temporarily ([c76b6c4](https://github.com/ovh/design-system/commit/c76b6c424834e98557f7d5cc5c68e6438fddb71a))
* **modal:** fix broken tests ([367ad90](https://github.com/ovh/design-system/commit/367ad9013e13e2be0478cf5bf941e48fb2b65ae7))
* **modal:** fix reviewed changes ([7e8cfcd](https://github.com/ovh/design-system/commit/7e8cfcd440d6ad97debcc25e2dcc7658de61f3e0))
* **modal:** forcing watcher trigger ([f71d16d](https://github.com/ovh/design-system/commit/f71d16d34476cb4caac506d7ddb9e17821c4482d))
* **modal:** refactor locationchangetrigger ([81f1d07](https://github.com/ovh/design-system/commit/81f1d07c78f299c71a882f20b17638271a083833))
* **modal:** trigger inert at modal open and fix e2e test ([32b44fc](https://github.com/ovh/design-system/commit/32b44fc16063969608c1c1dfea17c83c8dd948bc))
* **popover:** remove useless code in lifecycle ([33504f9](https://github.com/ovh/design-system/commit/33504f92b2410a03fa5666fc56f5ee25506f2656))
* **reports:** add missing components ([a97107a](https://github.com/ovh/design-system/commit/a97107a20ca09ef7565309589918a28838d6aea5))
* **sass:** fix lint errors ([0231f8d](https://github.com/ovh/design-system/commit/0231f8d0640672faf64b2c68a25cb70d58880810))
* **sass:** fixing imports and case error ([e32ebe4](https://github.com/ovh/design-system/commit/e32ebe4083977faa0f4ce993e97f1ee6124d8db1))
* **sass:** theme imports ([14f89a2](https://github.com/ovh/design-system/commit/14f89a2e862b94cab360e489fbaaab7039205084))
* **script:** update theme yarn script ([9974e6f](https://github.com/ovh/design-system/commit/9974e6fc99f6beeab432e0d48b91e1855901379d))
* **select:** ajustement mutationObserver ([a611d8f](https://github.com/ovh/design-system/commit/a611d8f8c422793dc3cc60a9bc6ca85cd8e6ac1a))
* **select:** change label on slot change ([8c73dd4](https://github.com/ovh/design-system/commit/8c73dd42d2562ebf81425f66b9ca0e101b60d4a2))
* **select:** multiple obsevable ([f03f1f2](https://github.com/ovh/design-system/commit/f03f1f23bc269abe607c0121fcf4964e38ac46da))
* **select:** no option found for mutationObserver ([4f64e2b](https://github.com/ovh/design-system/commit/4f64e2ba486c3687644eb74b5dd5e90be52bf075))
* **text:** add export to public api ([5e63f1a](https://github.com/ovh/design-system/commit/5e63f1a3e58d558428380ccd402896fbccfe2962))
* **text:** add missing test line for coverage ([813566e](https://github.com/ovh/design-system/commit/813566e80b3521cebf7a443847f287bb90b9784f))
* **text:** merge constrasted action with attributes ([8e8c2b2](https://github.com/ovh/design-system/commit/8e8c2b29b3b8f540ff4727b927eb5562535baa8b))
* **text:** remove destructuring object ([2cf2fe7](https://github.com/ovh/design-system/commit/2cf2fe7286c169b2bd501b10813f520cd42e6b12))
* **text:** restore ternary and add new test for it ([bab890c](https://github.com/ovh/design-system/commit/bab890c4a18d17fe5adcb816b83c47e89f78fa5d))
* **themes:** exclude broken file from lint && add root lint command ([162b287](https://github.com/ovh/design-system/commit/162b287f2ef1a416b66f7c0b353c656f02150b65))
* **theming:** use correct sass syntax ([4bd2298](https://github.com/ovh/design-system/commit/4bd2298b641a78b6a4d346681525125d7917653f))


### Features

* **app:** add new ovh components ([94c307f](https://github.com/ovh/design-system/commit/94c307f80f818efbe332b21bd614190545cf54c2))
* **datepicker:** add locale prop ([0cda07e](https://github.com/ovh/design-system/commit/0cda07eb26d7d8d2e2b17b3aa2b9fe160a2d7399))
* **sass linter:** added html reporter for stylelint ([bc9c3b1](https://github.com/ovh/design-system/commit/bc9c3b1471f480cbc4c7f4fa5697c25a20873e59))
* **sass linter:** added Stylelint with concentric order ([5610de2](https://github.com/ovh/design-system/commit/5610de2d19c7d560f6b037a3f2a2b93957b057a5))
* **sass linter:** adding lint scripts in all components' and theme's package.json ([d78cc5c](https://github.com/ovh/design-system/commit/d78cc5c2bcc676525d7b20e532b0e2d570e06839))
* **sass linter:** fixing at-rule-conditional-no-parentheses rule ([bc70eac](https://github.com/ovh/design-system/commit/bc70eac77984c8a8b13df979f672556fcecae0c8))
* **sass linter:** fixing basic stylelint errors ([e92252d](https://github.com/ovh/design-system/commit/e92252d068956b64c15dd992b6b374fecfe545fd))
* **sass linter:** fixing rollback stylelint errors ([e5619cc](https://github.com/ovh/design-system/commit/e5619ccd470fccc85c23e209ac20727587b61e79))
* **text:** take all variations in one page screenshot only ([2737681](https://github.com/ovh/design-system/commit/27376818870a800e3f40598178456e75ea3d1f39))
* **text:** use local import instead of theme directly ([6e50ce9](https://github.com/ovh/design-system/commit/6e50ce9af10371fab496b5e9921e1ff069249021))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [16.2.0](https://ovh.github.io/design-system/v16.2.0/?path=/docs/design-system-changelog--page) (2023-10-04)
[compare](https://github.com/ovh/design-system/compare/v16.1.1...v16.2.0)

### Bug Fixes

* **docs:** better type for Array & typo ([a2c99a4](https://github.com/ovh/design-system/commit/a2c99a44030bef1de2a08ee7c91822783b19f508))
* **menu:** update expected button element ([7fe7058](https://github.com/ovh/design-system/commit/7fe7058f42a1fd1e46433793161af0f3fe79529a))
* **text:** reorganize style files ([144c697](https://github.com/ovh/design-system/commit/144c697c1839c16ff62e26286fb91c9bc0ec7aa0))
* **textarea:** emit odsValueChange on value change ([753749f](https://github.com/ovh/design-system/commit/753749fd86557a3790d66bc7a3f4bc6194828b10))
* **textarea:** emit odsValueChange on value change ([d828b4e](https://github.com/ovh/design-system/commit/d828b4e7942d9ff93425fb594d69dc8f18dcc2c6))


### Features

* **ci:** add command to build only minimal required libs ([0828885](https://github.com/ovh/design-system/commit/082888576cea53e62072580f2f9d50fcebe507ad))
* **clipboard:** add tooltip message for confirmation ([#208](https://github.com/ovh/design-system/issues/208)) ([edd9463](https://github.com/ovh/design-system/commit/edd9463cb6b65a5d8c61105bf7a7bccc0bae2155))
* **datepicker:** addressing changes ([c8664f8](https://github.com/ovh/design-system/commit/c8664f82b7959c38117b1031303c48e44e2ee39d))
* **datepicker:** addressing changes ([c33cd08](https://github.com/ovh/design-system/commit/c33cd0800333c0fe1ec2dce4779d291bd23e9e81))
* **datepicker:** addressing changes ([536c061](https://github.com/ovh/design-system/commit/536c061e4da9e59e2071e9c314accb0617014246))
* **datepicker:** addressing changes ([5247506](https://github.com/ovh/design-system/commit/5247506bce475ce050365b066c9c57caf3f507c2))
* **datepicker:** addressing changes ([bd4dc48](https://github.com/ovh/design-system/commit/bd4dc48be6ef88af092e0c0a2211f5eeb8a57e42))
* **datepicker:** addressing changes ([e7e80c1](https://github.com/ovh/design-system/commit/e7e80c1e4262c153c9a34364b1d06404a23815c4))
* **datepicker:** addressing changes ([ab5e233](https://github.com/ovh/design-system/commit/ab5e2336200cfb48ba4591b426b8ec1336f765b0))
* **datepicker:** addressing changes ([0cc2f76](https://github.com/ovh/design-system/commit/0cc2f763040b9c06d1f6a9589eca05425e85bc65))
* **datepicker:** date picker component ([acc5b28](https://github.com/ovh/design-system/commit/acc5b2881a2eb89af5847305e7f19f58812c1a4b))
* **datepicker:** remove typedoc-json-to-md ([021d89f](https://github.com/ovh/design-system/commit/021d89f05c6680cf4bf6b95542f41202f8af1d09))
* **datepicker:** step 1, component with no style ([15b5f0e](https://github.com/ovh/design-system/commit/15b5f0e7a8a8d2646d750e0016183fc38f6c36b7))
* **datepicker:** step 2, styling the component ([#207](https://github.com/ovh/design-system/issues/207)) ([cd851a1](https://github.com/ovh/design-system/commit/cd851a112a19462351801a3a970b157f2e741eb5))
* **datepicker:** step 3, excluding dates ([#219](https://github.com/ovh/design-system/issues/219)) ([ed6cdb7](https://github.com/ovh/design-system/commit/ed6cdb7bc817de2847b03c0db4e04deb5a79b5bf))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [16.1.1](https://ovh.github.io/design-system/v16.1.1/?path=/docs/design-system-changelog--page) (2023-09-28)
[compare](https://github.com/ovh/design-system/compare/v16.1.0...v16.1.1)

### Bug Fixes

* **docs:** generate spec for multiple component ([96cf6fd](https://github.com/ovh/design-system/commit/96cf6fd6dfa221a492f3a59b4d3d6ea8a3934db3))
* **docs:** generate spec.md ([236bb64](https://github.com/ovh/design-system/commit/236bb6433175e8956d1e2a8b5b7e321a209f8b90))
* **docs:** import type ([cc77a5f](https://github.com/ovh/design-system/commit/cc77a5f3da677013d1dc506f6887227b1cb35db8))
* **storybook:** update tile attributes ([e11aea1](https://github.com/ovh/design-system/commit/e11aea15bc1bda5046bb2f3949ceeea7709f19ba))
* **tabs:** spec multiple ([5441ade](https://github.com/ovh/design-system/commit/5441ade2e04cbad48f9f55851d3ceb86535c18a7))





[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [16.1.0](https://ovh.github.io/design-system/v16.1.0/?path=/docs/design-system-changelog--page) (2023-09-27)
[compare](https://github.com/ovh/design-system/compare/v16.0.1...v16.1.0)

### Bug Fixes

* **build:** avoid crash on gh-page missing dir error ([2507ec2](https://github.com/ovh/design-system/commit/2507ec270e8f4154195653b628717d6d502886b8))
* **code:** added missing background-color for text ([b0d3d27](https://github.com/ovh/design-system/commit/b0d3d27a4585bf78d1b0f47b2346d3285b2b1215))
* **code:** contrasted versions colors for "primary", "info", "text" ([894ddd7](https://github.com/ovh/design-system/commit/894ddd7285ac3d51ba18a8f9ca7a2676289ad69d))
* **flag:** ods flag iso code with object freeze ([39e5c9b](https://github.com/ovh/design-system/commit/39e5c9b130a036b084539626b4545ecc0a75cfd3))
* **phone-number:** ajustement PR + import file dynamic ([e90ccef](https://github.com/ovh/design-system/commit/e90ccef088dfaaca1d2013834f70012e9196e3df))
* **phone-number:** default string for placeholder & prefix ([59f23a8](https://github.com/ovh/design-system/commit/59f23a84bf154517cced3e1c393aa304bed46e24))
* **phone-number:** file storybook ([fe3c5e0](https://github.com/ovh/design-system/commit/fe3c5e007adb8bc4c8ff96995c5984f8533abc37))
* **phone-number:** fix review ([355f250](https://github.com/ovh/design-system/commit/355f250b9c8205a583e039f5b18eda363741a577))
* **phone-number:** flag enum & list iso codes ([3d1f67f](https://github.com/ovh/design-system/commit/3d1f67f6cbfeb7660f1a33c251cdd4ee291a9ae5))
* **phone-number:** import type ([ba4a6f7](https://github.com/ovh/design-system/commit/ba4a6f7dd2073d23581572f8185476f358325cc8))
* **phone-number:** isoCode with second navigator option ([3c140e1](https://github.com/ovh/design-system/commit/3c140e1edeaedf5c2672c09b22d78607952b3ba4))
* **phone-number:** rebase ([0bd797f](https://github.com/ovh/design-system/commit/0bd797f3877674556e966eb6afaaa6e426fff329))
* **phone-number:** review ([4a0c71d](https://github.com/ovh/design-system/commit/4a0c71de7cf6f8debb100c8abce5019bfada7cef))
* **phone-number:** style select + clear input error + sort list select options ([77b1957](https://github.com/ovh/design-system/commit/77b19574adc3dacc16d2278b2b23905d87112032))
* **phone-number:** type countries ([3ead774](https://github.com/ovh/design-system/commit/3ead774d729b9c3f057e0dca89c5297acaf0ad61))
* **phone-number:** value type & remove el ([b3a4e5d](https://github.com/ovh/design-system/commit/b3a4e5db341fb865d7c62f40c4d1006a30a5a057))
* **progress-bar:** allow only number for both attributes ([d5711f4](https://github.com/ovh/design-system/commit/d5711f472ebf3441e3f5c91df2562b8be09c94c1))
* **select:** fix broken e2e screenshot tests ([02e409e](https://github.com/ovh/design-system/commit/02e409e7bdac8d4508f4e9e9d0775043087566cb))


### Features

* **input:** add prefix value ([ba33fe7](https://github.com/ovh/design-system/commit/ba33fe768c7d6a387a4cb55dd2822e2c799e6445))
* **input:** prefix storybook ([76ecf23](https://github.com/ovh/design-system/commit/76ecf23502fe4cf1be5089f8b88605a1a1472c8f))
* **phone-number:** add countries in component ([9da57dd](https://github.com/ovh/design-system/commit/9da57dd4f5616c4effe92b7d72438adf48741ef0))
* **phone-number:** add countries in component ([3c62dc4](https://github.com/ovh/design-system/commit/3c62dc408eec5c65bb6840f10fbbfdacbb660be3))
* **phone-number:** add countries in component ([808340b](https://github.com/ovh/design-system/commit/808340b201d046326d82c1e218f91d1c276dedcb))
* **phone-number:** add countries in component ([d5987bf](https://github.com/ovh/design-system/commit/d5987bf731305aec33f194e42e50320338e03f7c))
* **phone-number:** add countries in component ([9445b1c](https://github.com/ovh/design-system/commit/9445b1c68e4314ae2066af225e4bf09a4dd0d13d))
* **phone-number:** add countries in component ([32b79cf](https://github.com/ovh/design-system/commit/32b79cfa40296125dcd962bd47f49e93db85e47d))
* **phone-number:** add countries in component ([51308cc](https://github.com/ovh/design-system/commit/51308cc15a7c8c760b0d1d108fbefc97ef2735a6))
* **phone-number:** add new iso code & file trad for countries ([f018ef5](https://github.com/ovh/design-system/commit/f018ef54ef63a04a25ba7e63b2ef64d4c9bb7668))
* **phone-number:** add prefix input & selected label ([3cecc62](https://github.com/ovh/design-system/commit/3cecc629c3495f6c4bd8ef51d3ad3d2e88498d3c))
* **phone-number:** add test & validation value ([cabfeaa](https://github.com/ovh/design-system/commit/cabfeaa821644068fb506a30914bc0968ed592c6))
* **phone-number:** implem validation & placehoslder ([bfb2e74](https://github.com/ovh/design-system/commit/bfb2e743cb078239c2fa34b3d845ad02b7fa233c))
* **phone-number:** import translate file ([55b0990](https://github.com/ovh/design-system/commit/55b0990fae14da5f511df160742bec51c55c1c87))
* **phone-number:** step 1 init component with simple input ([c60e794](https://github.com/ovh/design-system/commit/c60e7940795ccf546463a8b21f4682713a1c9dba))
* **phone-number:** step 1 init component with simple input ([0fe9f5c](https://github.com/ovh/design-system/commit/0fe9f5c260ff44909aa0755ca522737750c60fd8))
* **select:** add slot selectedLabel ([#197](https://github.com/ovh/design-system/issues/197)) ([f8829b2](https://github.com/ovh/design-system/commit/f8829b23a1e3a2c9fa93c443a3baa32ecd670a9a))



[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [16.0.1](https://ovh.github.io/design-system/v16.0.1/?path=/docs/design-system-changelog--page) (2023-09-12)
[compare](https://github.com/ovh/design-system/compare/v16.0.0...v16.0.1)

**Note:** Version bump only for package ods







[Latest version](https://ovh.github.io/design-system/latest/?path=/docs/design-system-changelog--page)


## [16.0.0](https://ovh.github.io/design-system/v16.0.0/?path=/docs/design-system-changelog--page) (2023-09-11)
[compare](https://github.com/ovh/design-system/compare/v15.0.1...v16.0.0)

### Bug Fixes

* **arch:** update path to new packages name ([8679f03](https://github.com/ovh/design-system/commit/8679f0388ac609c775b1c2c86e272a2bbefa50bc))
* **button:** align content center ([cfd3da7](https://github.com/ovh/design-system/commit/cfd3da7a675bb32604b80cd1ea0debc51aeebf39))
* **button:** change textalign to text-align ([b2ef007](https://github.com/ovh/design-system/commit/b2ef0074fa583f865e8f5ab1d0d1b8f5a17aaccb))
* **button:** vertical align + test disabled ([268eeb2](https://github.com/ovh/design-system/commit/268eeb2f52b6ebe031a77b55eabd3e17991f0f73))
* **checkbox:** build packages/ & review ([a543a0c](https://github.com/ovh/design-system/commit/a543a0c7c1e8a1c5106fa2eee4161aec13a665b6))
* **checkbox:** enum name ([bf122ea](https://github.com/ovh/design-system/commit/bf122ea178444d9d2905915f0eade7b18fc9527b))
* **checkbox:** export & dependencies ([091dd6d](https://github.com/ovh/design-system/commit/091dd6d590ecce19d5afe72d8a77d537d57b391a))
* **checkbox:** rebase ([3cdb5df](https://github.com/ovh/design-system/commit/3cdb5df5a8e7723285fb894b648379d6ff6bfd8d))
* **checkbox-button:** fix sizes of boxes ([4df8f9e](https://github.com/ovh/design-system/commit/4df8f9ea7a98ac02cbd72d005d274e6959dcf1e3))
* **checkbox-button:** fix sizing in theme ([9bc48db](https://github.com/ovh/design-system/commit/9bc48db6948a9983d8a5f738b97b771d47459430))
* **ci:** force exact version on release ([4c70691](https://github.com/ovh/design-system/commit/4c70691885716c625d7b940961ebc6755823c645))
* **clipboard:** css cursor + border ([201c1e1](https://github.com/ovh/design-system/commit/201c1e1abdaec993919172b4af969b70d12bcec2))
* **clipboard:** disabled cursor ([fb65c8a](https://github.com/ovh/design-system/commit/fb65c8ab851718e0a6e2e0b8ad7b36098ca0fabd))
* **clipboard:** input cursor icon copy ([75f2762](https://github.com/ovh/design-system/commit/75f27620c1d6c69da558b2bf2e741131c5105268))
* **clipboard:** reject error ([d80f651](https://github.com/ovh/design-system/commit/d80f651c0ea87037069fd553b2bd5a3ef52ea525))
* **clipboard:** review ([32468dc](https://github.com/ovh/design-system/commit/32468dcec0c3c5d0084bddc6a0cf241f7c550c0e))
* **clipboard:** review PR ([7f0c918](https://github.com/ovh/design-system/commit/7f0c9183132b33a0c237af28f6b4448a502f7f86))
* **clipboard:** typo + add test keyboard ([db341cd](https://github.com/ovh/design-system/commit/db341cd7840da60aa34351da27435b833c245d69))
* **code:** display error when inserting long code inputs ([#138](https://github.com/ovh/design-system/issues/138)) ([b12fd47](https://github.com/ovh/design-system/commit/b12fd470f7e6fe0dfb6d4aa1c4c8002d76b27ac3))
* **code:** fix tests ([71a571a](https://github.com/ovh/design-system/commit/71a571ab98db626cc39086714714b36fb25cfaed))
* **components:** remove message built files ([7b6dd09](https://github.com/ovh/design-system/commit/7b6dd09cdb280b0e5828bfbc67cf8da99bdf9140))
* **doc:** put back file used in doc until storybook update ([983dd37](https://github.com/ovh/design-system/commit/983dd377abc83473afd3dfb214f38df9e47d56ee))
* **flag:** remove unnecessary instructions ([f740f78](https://github.com/ovh/design-system/commit/f740f789ea04807451c41f39a6dd770ca9919242))
* **flags:** add missing unia && fix doc ([9d6e264](https://github.com/ovh/design-system/commit/9d6e264a416e9b7f339f675e3ff3d2bba438a299))
* **input:** addressing changes ([4e98500](https://github.com/ovh/design-system/commit/4e98500f5653352e23f72da35413b84db3ee9370))
* **input:** block actions if disabled ([4f5b2ee](https://github.com/ovh/design-system/commit/4f5b2ee9718bb95c979b6d20b8145920ffd65a2c))
* **link:** focus box on safari ([420fdd7](https://github.com/ovh/design-system/commit/420fdd7c9ee84101bb5f5577709f852ffe48158a))
* **menu:** correct import type ([97b975e](https://github.com/ovh/design-system/commit/97b975eb196b0179fec508f1e467dc30f15a71a2))
* **menu:** removed core for subcomponent and fix imports ([94070ab](https://github.com/ovh/design-system/commit/94070ab65242a7e5f92fe667d748f95ddd7a85f3))
* **popover:** rm setAnchorMargin & add inline-flex to trigger ([5c4a214](https://github.com/ovh/design-system/commit/5c4a214ec27326890c19443a6d23ab641c656081))
* **quantity:** set button width ([92715a9](https://github.com/ovh/design-system/commit/92715a9993baa153075d46a581a37c1d5b1005fa))
* **radio:** fix type of radioGroup and check for el ([2122fb4](https://github.com/ovh/design-system/commit/2122fb4101cbf03f0f5d81ca97f83a9f6f5826df))
* **radio:** replace ods logger on index dev file ([1cdaf65](https://github.com/ovh/design-system/commit/1cdaf65c3f821f224605dee503cc175042f8e90d))
* **radio:** review ([3a7c79b](https://github.com/ovh/design-system/commit/3a7c79bf42a3d8c78104a6b1c825bcd548fad4f7))
* **radio-group:** fix undefined error onDestroy ([91b88c3](https://github.com/ovh/design-system/commit/91b88c316074960035f198ffe2a2f23508d08d4c))
* **range:** fix css ([398dfc3](https://github.com/ovh/design-system/commit/398dfc38d6827dda91c33f262a4e9f551a5e082a))
* **range:** use flex by default ([0b043ae](https://github.com/ovh/design-system/commit/0b043aeed892b84518f33fd549352fcfbb5dc3fd))
* **reports:** remove packages-new specific paths ([8c51c26](https://github.com/ovh/design-system/commit/8c51c26f13a2f1df5c005ad4d98f9ecafb6725bc))
* **search-bar:** button disabled + contrasted ([9352323](https://github.com/ovh/design-system/commit/93523234810857d58f726758b59ab85a12aac9c6))
* **search-bar:** css ajustement + story remove control value ([12e65a0](https://github.com/ovh/design-system/commit/12e65a030535849e0d5f0b9faafde15c667f61cf))
* **search-bar:** icon color in contrasted ([838f284](https://github.com/ovh/design-system/commit/838f2843866622a1064eda606062d49990fc2564))
* **search-bar:** remove clipboard file + dep icon ([a7bd479](https://github.com/ovh/design-system/commit/a7bd479c2db047bd2e42cc33087b96d2164da1bd))
* **search-bar:** story title + select disabled + button align ([029d392](https://github.com/ovh/design-system/commit/029d39238699e9b20f4ef78bc8060c88f8d01899))
* **search-bar:** test screenshot ([c70e3d7](https://github.com/ovh/design-system/commit/c70e3d765ae1e0377b0c451cfa44991841e7cb90))
* **searchbar:** align surface on select ([4384a59](https://github.com/ovh/design-system/commit/4384a59c4e99912d3f312733edc71ed09069c65d))
* **searchbar:** fix rebase ([1711181](https://github.com/ovh/design-system/commit/171118171388429c1f7b2b0079757e0f1f1f50db))
* **searchbar:** pr comment ([9b04b49](https://github.com/ovh/design-system/commit/9b04b49ca5016b2b39e73937bec19d95dcf29a71))
* **searchbar:** specfications ([f50b75f](https://github.com/ovh/design-system/commit/f50b75f888b4ad67f2d2b97b42dbe33d0244b5d9))
* **searchbar:** width ([02f8440](https://github.com/ovh/design-system/commit/02f8440d313620579feb4e5096bd61c771ebaf1d))
* **select:** navigation with keys improvments ([#118](https://github.com/ovh/design-system/issues/118)) ([4ffbec3](https://github.com/ovh/design-system/commit/4ffbec3066838f3531d7f8b42a21261f1d2d15fd))
* **select:** remove duplicated dependency ([b7703c0](https://github.com/ovh/design-system/commit/b7703c07c25874c0e0f95402f7cd62f8e161b6b0))
* **select:** remove useless comments ([bc14cb9](https://github.com/ovh/design-system/commit/bc14cb9d8cd41db04976b45a0e873a522883df36))
* **select:** surface width no longer the same than trigger ([910816f](https://github.com/ovh/design-system/commit/910816f1d9093a6a5deca2ea34a82a95cff75ccd))
* **select:** unselect non validated option after closing ([ac49716](https://github.com/ovh/design-system/commit/ac497165a0e88907c4d2c1774ec8dd3aab3a3ba6))
* **skeleton:** display size correctly when inline ([cd062dc](https://github.com/ovh/design-system/commit/cd062dcbdf1f74600ba16e453708cf15013a4859))
* **storybook:** add public assets to build ([3def7b0](https://github.com/ovh/design-system/commit/3def7b0e06b7bfd012b048a50f5f6126a90e15ae))
* **storybook:** prevent static dir to be ignored on build ([#128](https://github.com/ovh/design-system/issues/128)) ([3b66608](https://github.com/ovh/design-system/commit/3b66608e5779fad5579ac3bcc275a3906ec14877))
* **switch:** export switchItem ([01cf79e](https://github.com/ovh/design-system/commit/01cf79e1f87c155184218e2ce47c95f4da6c6933))
* **tabs:** theming import ([4286a54](https://github.com/ovh/design-system/commit/4286a541c47e3a23dbc241c5ef19335d7b7da3b0))
* **tabs:** use correct theming dependency ([b31672a](https://github.com/ovh/design-system/commit/b31672aea674bc2f5831b9b678f36c83b67d079a))
* **toggle:** fix default attributes import ([e3205ff](https://github.com/ovh/design-system/commit/e3205ff158b031a731771bb709ca2592a9ec9955))
* **toggle:** import type ([dc122bf](https://github.com/ovh/design-system/commit/dc122bfecdec3f9fcfad23b177b8ebb1322417aa))


### Features

* **accordion:** move && simplify component accordion ([ffc42c0](https://github.com/ovh/design-system/commit/ffc42c0622f3663ab7a37dfe92d09cb9de683771))
* **arch:** move && simplify component breadcrumb ([f376a1c](https://github.com/ovh/design-system/commit/f376a1c5959d8261423fca3448c1ae8a076ac6c6))
* **arch:** move && simplify component button ([a337fe9](https://github.com/ovh/design-system/commit/a337fe900ceffc0fd81a54818719aa6f2d003d62))
* **arch:** move && simplify component cart ([9d3dca7](https://github.com/ovh/design-system/commit/9d3dca75ddc44497750bfa497289f1d7b1d4c508))
* **arch:** move && simplify component chip ([b0c1366](https://github.com/ovh/design-system/commit/b0c1366d6434f784ddd626bd2332cdd8a414a54c))
* **arch:** move && simplify component clipboard ([e99f700](https://github.com/ovh/design-system/commit/e99f7000b2bc0c8cb60435b9a2cf89b5935ca55a))
* **arch:** move && simplify component code ([cdb5a14](https://github.com/ovh/design-system/commit/cdb5a146cbc7fef4b5556551d700ab71d28a41f0))
* **arch:** move && simplify component collapsible ([4c1dfec](https://github.com/ovh/design-system/commit/4c1dfec88854d5271b2025422d62f80588436f5f))
* **arch:** move && simplify component content-addon ([9740a27](https://github.com/ovh/design-system/commit/9740a27015d79d7cf8dce65896407a23de86d1ba))
* **arch:** move && simplify component form field ([0961ca1](https://github.com/ovh/design-system/commit/0961ca115b0f0021ebdf0df8e92d2ee5fab9fa80))
* **arch:** move && simplify component icon ([1ed99a0](https://github.com/ovh/design-system/commit/1ed99a066bd7900a41cb2ec1bf804a08445cad68))
* **arch:** move && simplify component input ([aaea32b](https://github.com/ovh/design-system/commit/aaea32bd09e70cf9beff0c18859b20aa3ac82314))
* **arch:** move && simplify component link ([034064d](https://github.com/ovh/design-system/commit/034064d11680a0151398e8ed3dd6989552b92ffc))
* **arch:** move && simplify component Modal ([d2b50f1](https://github.com/ovh/design-system/commit/d2b50f197cac92c613ec3ba5d87aa60247b21413))
* **arch:** move && simplify component Modal ([639470a](https://github.com/ovh/design-system/commit/639470aacbf088aea9cd04f6e4ccf96a3eae5dfa))
* **arch:** move && simplify component pagination ([f4a7838](https://github.com/ovh/design-system/commit/f4a783861e000e2c7fe4ba6bd577cb47e0175760))
* **arch:** move && simplify component password ([f3e9d0a](https://github.com/ovh/design-system/commit/f3e9d0aab81fb22e05146307e2da849501899196))
* **arch:** move && simplify component popover ([e5df571](https://github.com/ovh/design-system/commit/e5df57162986c7119484246417e77a04cc8be7d5))
* **arch:** move && simplify component progress-bar ([4909007](https://github.com/ovh/design-system/commit/490900705687b0fa95b37274980a529fffcf9365))
* **arch:** move && simplify component progress-bar ([d364278](https://github.com/ovh/design-system/commit/d364278ab146632905487ebfe9b06abadb39296f))
* **arch:** move && simplify component progress-bar ([0ffc684](https://github.com/ovh/design-system/commit/0ffc68497ffd120e7569bc72fa4cd5c3321c7d1d))
* **arch:** move && simplify component quantity ([2d0ac2b](https://github.com/ovh/design-system/commit/2d0ac2bd36547f160daab7a18e1b5d29e79e7289))
* **arch:** move && simplify component select ([742d2b1](https://github.com/ovh/design-system/commit/742d2b1f136f25284cc87b7e3fbf8e3fa91b24fd))
* **arch:** move && simplify component skeleton ([d6e198b](https://github.com/ovh/design-system/commit/d6e198bd2d0550cd2576c93c413013e4105005ea))
* **arch:** move && simplify component skeleton ([2003153](https://github.com/ovh/design-system/commit/200315337cd7ab3cafc1163c654b6fccf10f5edb))
* **arch:** move && simplify component skeleton - review ([e310c7d](https://github.com/ovh/design-system/commit/e310c7d829bfd7a33f2e5dde6ad61a44f1265507))
* **arch:** move && simplify component spinner ([86b49ca](https://github.com/ovh/design-system/commit/86b49ca23053c70d1f4f18aa8126dda61c1867a0))
* **arch:** move && simplify component Tabs ([a13bab7](https://github.com/ovh/design-system/commit/a13bab7a8be5718a278912582df5ca480b341b8f))
* **arch:** move && simplify component Tabs ([2f54cd7](https://github.com/ovh/design-system/commit/2f54cd7c043f4b1d5090c87ec641eb14316db229))
* **arch:** move && simplify component Tabs ([cf234a7](https://github.com/ovh/design-system/commit/cf234a794a987ea269e306a110f0c561c7eb19fc))
* **arch:** move && simplify component tooltip ([b64338e](https://github.com/ovh/design-system/commit/b64338e78a8d5b1e0159059ecbd37619a8456851))
* **arch:** move cdk ([1e437e2](https://github.com/ovh/design-system/commit/1e437e2b1c5d34857cc29706dedfa50cd6ed133f))
* **button:** add textAlign attribute ([23f544d](https://github.com/ovh/design-system/commit/23f544d821d7b8e62eb68d8a1d1879c9e022aa38))
* **clipboard:** add test ([9113322](https://github.com/ovh/design-system/commit/9113322b70556e4626e308134b1f517472f3fcaf))
* **clipboard:** generate component ([9acd899](https://github.com/ovh/design-system/commit/9acd899d15d50907ed714f5554a86672b8c442e5))
* **deps:** use fixed library version ([116d583](https://github.com/ovh/design-system/commit/116d58306b5c528f127dcfa1a1043507f2ec5141))
* **divider:** move && simplify component divider ([3b50868](https://github.com/ovh/design-system/commit/3b508685f83f95d06741ad89b59cc6df3c9caf9b))
* **flag:** migrate to new archi ([5e0ea78](https://github.com/ovh/design-system/commit/5e0ea7801aa7404a9e2dc726be254d53353b649c))
* **menu:** add menu on new archi ([4456898](https://github.com/ovh/design-system/commit/4456898d12ad03f37facb447cf30869361884f61))
* **modal:** addressing changes ([b1f8f95](https://github.com/ovh/design-system/commit/b1f8f959da587003575fb8d1e98ad35f620966e1))
* **modal:** addressing changes ([34b77a4](https://github.com/ovh/design-system/commit/34b77a43f79fc743d12d4c25e83fde9fe209954e))
* **modal:** addressing changes ([c697225](https://github.com/ovh/design-system/commit/c69722570636360651f58c6679cfd857d2fd518d))
* **modal:** addressing changes ([9634396](https://github.com/ovh/design-system/commit/9634396fe49c148fc14fe3ef1928c359c82a47d0))
* **modal:** correcting excluded dependencies ([577e799](https://github.com/ovh/design-system/commit/577e799a9c2f0021aa1df5333734cd0ff6bb16ad))
* **modal:** fixing Storybook & addressing changes ([e6b576f](https://github.com/ovh/design-system/commit/e6b576f9e7666632b7c8f97fe9dd30b3389ad7f8))
* **modal:** multi-modal handle, inert elements & circle button ([384947a](https://github.com/ovh/design-system/commit/384947af7a5c6f276ad5fef872d2b6ccc5bf6abd))
* **modal:** proper rebase ([2d9b08e](https://github.com/ovh/design-system/commit/2d9b08e92efd1c312645ed7e7608b0d8f06fdb92))
* **modal:** rendering & testing component ([4a9e478](https://github.com/ovh/design-system/commit/4a9e47865573b521f307d3009b791b4381869bf0))
* **modal:** testing & storybook ([8040dca](https://github.com/ovh/design-system/commit/8040dca499edc706187408aa84eab7c93788b2b2))
* **radio-button:** move && simplify component radio-button ([0712ca1](https://github.com/ovh/design-system/commit/0712ca101f237f359eaab6cd49bdef9c14ab2a72))
* **range:** move to new archi ([ad0875f](https://github.com/ovh/design-system/commit/ad0875f5a40e5d97f6dca346e1800d9702bc85a1))
* **search-bar:** generate components ([e37b0c3](https://github.com/ovh/design-system/commit/e37b0c39d76db081522011ea7fdcc624911b943c))
* **search-bar:** implem V1 ([ff686d6](https://github.com/ovh/design-system/commit/ff686d6777d37a4520dee187c056d0e489782a3f))
* **searchbar:** end storybook + test ([1352c8a](https://github.com/ovh/design-system/commit/1352c8a729922af7bb4a2efd388e15427b9e774f))
* **tile:** move && simplify component tile ([23fc059](https://github.com/ovh/design-system/commit/23fc059892e0fca6465731b8bbc590cb630c7382))
* **toggle:** migrate to new archi ([6fb9a0d](https://github.com/ovh/design-system/commit/6fb9a0d024ab21c26fea87659e5219d810960d66))





[Latest version](https://ovhcloud.design/latest/?path=/docs/design-system-changelog--page)


## [15.0.1](https://ovhcloud.design/v15.0.1/?path=/docs/design-system-changelog--page) (2023-07-26)
[compare](https://github.com/ovh/design-system/compare/v15.0.0...v15.0.1)

### Bug Fixes

* **release:** remove private on new packages to publish ([0cd6ed9](https://github.com/ovh/design-system/commit/0cd6ed9049498d7697a51829b58d7620f946c94f))





[Latest version](https://ovhcloud.design/latest/?path=/docs/design-system-changelog--page)


## [15.0.0](https://ovhcloud.design/v15.0.0/?path=/docs/design-system-changelog--page) (2023-07-25)
[compare](https://github.com/ovh/design-system/compare/v13.0.1...v15.0.0)

### Bug Fixes

* **checkbox-button:** add aspect ratio to 1 ([#79](https://github.com/ovh/design-system/issues/79)) ([cc72649](https://github.com/ovh/design-system/commit/cc726492ed0180456c39207ad4bcd31f72094908))
* **generator:** generate good version ([27207e6](https://github.com/ovh/design-system/commit/27207e681649827b3e69500b1473e266aad6f3d8))
* **input:** set cursor to not-allowed when disabled ([#101](https://github.com/ovh/design-system/issues/101)) ([43ee887](https://github.com/ovh/design-system/commit/43ee88707f82557c1a1cd78e207870cf5780e5c0))
* **link:** add missing color for active state ([#81](https://github.com/ovh/design-system/issues/81)) ([0ed10dc](https://github.com/ovh/design-system/commit/0ed10dc8a3d5b7875bacfe20bacd9d0333b6d6e6))
* **link:** fix link host container size to match its content ([#82](https://github.com/ovh/design-system/issues/82)) ([d9b3900](https://github.com/ovh/design-system/commit/d9b390035b07f1b88d83bb0d007398b469f8ecc1))
* **password:** use latest release version ([666b4db](https://github.com/ovh/design-system/commit/666b4db24ee102ba20c63bea61708710061e5183))
* **popover:** change toBeFalse to toBe false in testing ([#86](https://github.com/ovh/design-system/issues/86)) ([b2e74b7](https://github.com/ovh/design-system/commit/b2e74b7648b7b6e0ecae89493c0c4832962f6abe))
* **radio:** disable tabindex on disabled radio ([#95](https://github.com/ovh/design-system/issues/95)) ([cfb31b6](https://github.com/ovh/design-system/commit/cfb31b696b0c75e7f0256ca87c74995267df348a))
* **storybook:** change Tile attribute interactive to hoverable ([#107](https://github.com/ovh/design-system/issues/107)) ([2fc6eee](https://github.com/ovh/design-system/commit/2fc6eeebc612e325e033e5f1ac0f95cec2ad7e29))
* **textarea:** remove 100% width when flex is removed ([#83](https://github.com/ovh/design-system/issues/83)) ([5a4563e](https://github.com/ovh/design-system/commit/5a4563ebf5f4df54dfab4d9c88ae3801c84e82bd))
* **tile:** add hoverable attribute to avoid double focus in radio when interactive ([#80](https://github.com/ovh/design-system/issues/80)) ([9429178](https://github.com/ovh/design-system/commit/942917827474b7a0524ea4d26fbaade95baee55f))
* force @types/ws version ([#76](https://github.com/ovh/design-system/issues/76)) ([30ad527](https://github.com/ovh/design-system/commit/30ad527cdae4718e08cd11bc82a5ac79646a81f0))


### Features

* **text:** export attribute interface ([3c0f1c6](https://github.com/ovh/design-system/commit/3c0f1c6c9c72ad345953da2a1069f57c77671688))
* update whats new page ([#102](https://github.com/ovh/design-system/issues/102)) ([27aba78](https://github.com/ovh/design-system/commit/27aba78e296f7ba3d450595b31a4c3e5406a20b3))
* **cdk:** manage edge cases ([#99](https://github.com/ovh/design-system/issues/99)) ([fa88aee](https://github.com/ovh/design-system/commit/fa88aeeff3639013c36b3c9af7181a3654f26c32))
* **form-field:** rendering, styling, testing and documenting ([#97](https://github.com/ovh/design-system/issues/97)) ([d249998](https://github.com/ovh/design-system/commit/d249998b90e08280d2e37c04606f3a9419b026ec))
* **icon:** add hover style ([#77](https://github.com/ovh/design-system/issues/77)) ([d4b221f](https://github.com/ovh/design-system/commit/d4b221ff82a67b63b2eba89022bb9dff9b0d12ec))
* **input-v1:** upgrading component ([#71](https://github.com/ovh/design-system/issues/71)) ([5609893](https://github.com/ovh/design-system/commit/56098935d29be39dbc9a763fb0b92396544f4d44))
* **location-tile:** deprecated component ([#92](https://github.com/ovh/design-system/issues/92)) ([d7d653e](https://github.com/ovh/design-system/commit/d7d653e4f6527808def180f848d9aee0c8112208))
* **popover:** add new component popover ([#14](https://github.com/ovh/design-system/issues/14)) ([507155c](https://github.com/ovh/design-system/commit/507155c4961c69adc5f98fd7c7c85518c483893f))
* **storybook:** add deprecated and new badge ([#91](https://github.com/ovh/design-system/issues/91)) ([e6c82fb](https://github.com/ovh/design-system/commit/e6c82fb325de45fbbaf32d281e8826f2d4ca5478))
* add progress bar component ([#62](https://github.com/ovh/design-system/issues/62)) ([9d35e79](https://github.com/ovh/design-system/commit/9d35e79edf6a9680775d20ab8e44884ff7d8d381))





[Latest version](https://ovhcloud.design/latest/?path=/docs/design-system-changelog--page)


## [14.1.1](https://ovhcloud.design/v14.1.1/?path=/docs/design-system-changelog--page) (2023-07-19)
[compare](https://github.com/ovh/design-system/compare/v14.1.0...v14.1.1)

### Bug Fixes

* **input:** set cursor to not-allowed when disabled ([#101](https://github.com/ovh/design-system/issues/101)) ([43ee887](https://github.com/ovh/design-system/commit/43ee88707f82557c1a1cd78e207870cf5780e5c0))


### Features

* update whats new page ([#102](https://github.com/ovh/design-system/issues/102)) ([a3a5fb7](https://github.com/ovh/design-system/commit/a3a5fb734815e21050de820a1964b4781323fe6b))





[Latest version](https://ovhcloud.design/latest/?path=/docs/design-system-changelog--page)


## [14.1.0](https://ovhcloud.design/v14.1.0/?path=/docs/design-system-changelog--page) (2023-07-18)
[compare](https://github.com/ovh/design-system/compare/v13.0.1...v14.1.0)

### Bug Fixes

* **checkbox-button:** add aspect ratio to 1 ([#79](https://github.com/ovh/design-system/issues/79)) ([cc72649](https://github.com/ovh/design-system/commit/cc726492ed0180456c39207ad4bcd31f72094908))
* **generator:** generate good version ([27207e6](https://github.com/ovh/design-system/commit/27207e681649827b3e69500b1473e266aad6f3d8))
* **link:** add missing color for active state ([#81](https://github.com/ovh/design-system/issues/81)) ([0ed10dc](https://github.com/ovh/design-system/commit/0ed10dc8a3d5b7875bacfe20bacd9d0333b6d6e6))
* **link:** fix link host container size to match its content ([#82](https://github.com/ovh/design-system/issues/82)) ([d9b3900](https://github.com/ovh/design-system/commit/d9b390035b07f1b88d83bb0d007398b469f8ecc1))
* **popover:** change toBeFalse to toBe false in testing ([#86](https://github.com/ovh/design-system/issues/86)) ([b2e74b7](https://github.com/ovh/design-system/commit/b2e74b7648b7b6e0ecae89493c0c4832962f6abe))
* **radio:** disable tabindex on disabled radio ([#95](https://github.com/ovh/design-system/issues/95)) ([cfb31b6](https://github.com/ovh/design-system/commit/cfb31b696b0c75e7f0256ca87c74995267df348a))
* **textarea:** remove 100% width when flex is removed ([#83](https://github.com/ovh/design-system/issues/83)) ([5a4563e](https://github.com/ovh/design-system/commit/5a4563ebf5f4df54dfab4d9c88ae3801c84e82bd))
* **tile:** add hoverable attribute to avoid double focus in radio when interactive ([#80](https://github.com/ovh/design-system/issues/80)) ([9429178](https://github.com/ovh/design-system/commit/942917827474b7a0524ea4d26fbaade95baee55f))
* force @types/ws version ([#76](https://github.com/ovh/design-system/issues/76)) ([30ad527](https://github.com/ovh/design-system/commit/30ad527cdae4718e08cd11bc82a5ac79646a81f0))


### Features

* **cdk:** manage edge cases ([#99](https://github.com/ovh/design-system/issues/99)) ([fa88aee](https://github.com/ovh/design-system/commit/fa88aeeff3639013c36b3c9af7181a3654f26c32))
* **form-field:** rendering, styling, testing and documenting ([#97](https://github.com/ovh/design-system/issues/97)) ([d249998](https://github.com/ovh/design-system/commit/d249998b90e08280d2e37c04606f3a9419b026ec))
* **icon:** add hover style ([#77](https://github.com/ovh/design-system/issues/77)) ([d4b221f](https://github.com/ovh/design-system/commit/d4b221ff82a67b63b2eba89022bb9dff9b0d12ec))
* **input-v1:** upgrading component ([#71](https://github.com/ovh/design-system/issues/71)) ([5609893](https://github.com/ovh/design-system/commit/56098935d29be39dbc9a763fb0b92396544f4d44))
* **location-tile:** deprecated component ([#92](https://github.com/ovh/design-system/issues/92)) ([d7d653e](https://github.com/ovh/design-system/commit/d7d653e4f6527808def180f848d9aee0c8112208))
* **popover:** add new component popover ([#14](https://github.com/ovh/design-system/issues/14)) ([507155c](https://github.com/ovh/design-system/commit/507155c4961c69adc5f98fd7c7c85518c483893f))
* **storybook:** add deprecated and new badge ([#91](https://github.com/ovh/design-system/issues/91)) ([e6c82fb](https://github.com/ovh/design-system/commit/e6c82fb325de45fbbaf32d281e8826f2d4ca5478))
* add progress bar component ([#62](https://github.com/ovh/design-system/issues/62)) ([9d35e79](https://github.com/ovh/design-system/commit/9d35e79edf6a9680775d20ab8e44884ff7d8d381))





[Latest version](https://ovhcloud.design/latest/?path=/docs/design-system-changelog--page)


## [14.0.1](https://ovhcloud.design/v14.0.1/?path=/docs/design-system-changelog--page) (2023-06-28)
[compare](https://github.com/ovh/design-system/compare/v14.0.0...v14.0.1)

### Bug Fixes

* **dependencies:** rm multi dep since version tags wont update ([#88](https://github.com/ovh/design-system/issues/88)) ([9e3f2c8](https://github.com/ovh/design-system/commit/9e3f2c8af4afb7bad17985ca1cdc000533b23c2f))





[Latest version](https://ovhcloud.design/latest/?path=/docs/design-system-changelog--page)


## [14.0.0](https://ovhcloud.design/v14.0.0/?path=/docs/design-system-changelog--page) (2023-06-28)
[compare](https://github.com/ovh/design-system/compare/v13.0.1...v14.0.0)

### Bug Fixes

* **checkbox-button:** add aspect ratio to 1 ([#79](https://github.com/ovh/design-system/issues/79)) ([cc72649](https://github.com/ovh/design-system/commit/cc726492ed0180456c39207ad4bcd31f72094908))
* **generator:** generate good version ([27207e6](https://github.com/ovh/design-system/commit/27207e681649827b3e69500b1473e266aad6f3d8))
* **link:** add missing color for active state ([#81](https://github.com/ovh/design-system/issues/81)) ([0ed10dc](https://github.com/ovh/design-system/commit/0ed10dc8a3d5b7875bacfe20bacd9d0333b6d6e6))
* **link:** fix link host container size to match its content ([#82](https://github.com/ovh/design-system/issues/82)) ([d9b3900](https://github.com/ovh/design-system/commit/d9b390035b07f1b88d83bb0d007398b469f8ecc1))
* **popover:** change toBeFalse to toBe false in testing ([#86](https://github.com/ovh/design-system/issues/86)) ([b2e74b7](https://github.com/ovh/design-system/commit/b2e74b7648b7b6e0ecae89493c0c4832962f6abe))
* **textarea:** remove 100% width when flex is removed ([#83](https://github.com/ovh/design-system/issues/83)) ([5a4563e](https://github.com/ovh/design-system/commit/5a4563ebf5f4df54dfab4d9c88ae3801c84e82bd))
* **tile:** add hoverable attribute to avoid double focus in radio when interactive ([#80](https://github.com/ovh/design-system/issues/80)) ([9429178](https://github.com/ovh/design-system/commit/942917827474b7a0524ea4d26fbaade95baee55f))
* force @types/ws version ([#76](https://github.com/ovh/design-system/issues/76)) ([30ad527](https://github.com/ovh/design-system/commit/30ad527cdae4718e08cd11bc82a5ac79646a81f0))


### Features

* **icon:** add hover style ([#77](https://github.com/ovh/design-system/issues/77)) ([d4b221f](https://github.com/ovh/design-system/commit/d4b221ff82a67b63b2eba89022bb9dff9b0d12ec))
* **input-v1:** upgrading component ([#71](https://github.com/ovh/design-system/issues/71)) ([5609893](https://github.com/ovh/design-system/commit/56098935d29be39dbc9a763fb0b92396544f4d44))
* **popover:** add new component popover ([#14](https://github.com/ovh/design-system/issues/14)) ([507155c](https://github.com/ovh/design-system/commit/507155c4961c69adc5f98fd7c7c85518c483893f))
* add progress bar component ([#62](https://github.com/ovh/design-system/issues/62)) ([9d35e79](https://github.com/ovh/design-system/commit/9d35e79edf6a9680775d20ab8e44884ff7d8d381))





[Latest version](https://ovhcloud.design/latest/?path=/docs/design-system-changelog--page)


## [13.0.1](https://ovhcloud.design/v13.0.1/?path=/docs/design-system-changelog--page) (2023-06-09)
[compare](https://github.com/ovh/design-system/compare/v13.0.0...v13.0.1)

### Bug Fixes

* **testing:** re add jest-transform-stub into dep ([2b3a287](https://github.com/ovh/design-system/commit/2b3a287d58c8ca453d31f2c8002f820aa8d6cef1))
* **testing:** re add jest-transform-stub into dep ([db98801](https://github.com/ovh/design-system/commit/db9880163a7bdaceecbf054f39b6ebad01c2f13a))





[Latest version](https://ovhcloud.design/latest/?path=/docs/design-system-changelog--page)


## [13.0.0](https://ovhcloud.design/v13.0.0/?path=/docs/design-system-changelog--page) (2023-06-08)
[compare](https://github.com/ovh/design-system/compare/v12.1.3...v13.0.0)

### Bug Fixes

* **breadcrumb:** ensure alignement with empty text ([#65](https://github.com/ovh/design-system/issues/65)) ([d3a91e3](https://github.com/ovh/design-system/commit/d3a91e320b31b306cbd1980b1877e7fe63fe48b7))
* align icon and label in link ([#64](https://github.com/ovh/design-system/issues/64)) ([4c7c0ce](https://github.com/ovh/design-system/commit/4c7c0cee2d1fe35ac7c5388c70d1a8aba16311aa))
* **chip:** apply style on element focus ([#60](https://github.com/ovh/design-system/issues/60)) ([a0229fc](https://github.com/ovh/design-system/commit/a0229fc8f38a91ff69b956dfbaf6e86927270321))
* **generator:** remove duplicate import + prepend import in file ([#40](https://github.com/ovh/design-system/issues/40)) ([780ee66](https://github.com/ovh/design-system/commit/780ee663cea6772f4b1355bee5f13a8c12d8d6f8))
* **input:** not emit odsValueChange on init component ([#48](https://github.com/ovh/design-system/issues/48)) ([f789285](https://github.com/ovh/design-system/commit/f78928508ce82a0b6e61e2f4e34009890bc0c240))
* **link:** set href & target optionnal ([#61](https://github.com/ovh/design-system/issues/61)) ([4943d84](https://github.com/ovh/design-system/commit/4943d84e0650acc0800cd011b2d44989225e4b6e))
* **ods:** set node-sass to v8 to avoid install issue with M1 mac ([#39](https://github.com/ovh/design-system/issues/39)) ([31c5c3e](https://github.com/ovh/design-system/commit/31c5c3e5ddee6564b3836eb5b6d86f09ae4336d5))
* **select:** check outside click target inside its DOM ([#51](https://github.com/ovh/design-system/issues/51)) ([fce9049](https://github.com/ovh/design-system/commit/fce904978088f8405899575d39f2f629482e0bc9))


### Features

* **doc:** add whats new and migration guide ([#66](https://github.com/ovh/design-system/issues/66)) ([ddfea04](https://github.com/ovh/design-system/commit/ddfea04c8b7a0b9d05cd882a9d21dd10e0546f30))
* add circle shape in button ([#42](https://github.com/ovh/design-system/issues/42)) ([d024fae](https://github.com/ovh/design-system/commit/d024faecdda903d291a5bb88323c3dc4da3a5a0e))
* **component.pagination:** Add new component pagination ([#10](https://github.com/ovh/design-system/issues/10)) ([3b4c767](https://github.com/ovh/design-system/commit/3b4c767b5fb2c7d90b8acf2e787d69aa5a048c0f))
* **icons:** add download icon ([#46](https://github.com/ovh/design-system/issues/46)) ([5348075](https://github.com/ovh/design-system/commit/5348075b3faff0831caa521b435a0e6c2d2de88d))



[Latest version](https://ovhcloud.design/latest/?path=/docs/design-system-changelog--page)


## [12.1.3](https://ovhcloud.design/v12.1.3/?path=/docs/design-system-changelog--page) (2023-05-16)
[compare](https://github.com/ovh/design-system/compare/v12.1.2...v12.1.3)

**Note:** Version bump only for package ods





[Latest version](https://ovhcloud.design/latest/?path=/docs/design-system-changelog--page)


## [12.1.2](https://ovhcloud.design/v12.1.2/?path=/docs/design-system-changelog--page) (2023-05-16)
[compare](https://github.com/ovh/design-system/compare/v12.1.1...v12.1.2)

**Note:** Version bump only for package ods







[Latest version](https://ovhcloud.design/latest/?path=/docs/design-system-changelog--page)


## [12.1.1](https://ovhcloud.design/v12.1.1/?path=/docs/design-system-changelog--page) (2023-05-05)
[compare](https://github.com/ovh/design-system/compare/v12.1.0...v12.1.1)

### Bug Fixes

* **storybook:** wrong links on home page ([#35](https://github.com/ovh/design-system/issues/35)) ([d582187](https://github.com/ovh/design-system/commit/d58218795fd7c243535fd6502ea32878d2eb4cc0))





[Latest version](https://ovhcloud.design/latest/?path=/docs/design-system-changelog--page)


## [12.1.0](https://ovhcloud.design/v12.1.0/?path=/docs/design-system-changelog--page) (2023-05-03)
[compare](https://github.com/ovh/design-system/compare/v12.0.5...v12.1.0)

### Bug Fixes

* **tabs:** fix tabs for master ([#34](https://github.com/ovh/design-system/issues/34)) ([61bfe4a](https://github.com/ovh/design-system/commit/61bfe4accfba7df4cc176a581956dcf8ea5b1e4d))
* remove yarn.lock for generator library ([#17](https://github.com/ovh/design-system/issues/17)) ([ee0e5b8](https://github.com/ovh/design-system/commit/ee0e5b8157608270bc3e2783226f178165eb1ea3))
* wrong packages versions ([#32](https://github.com/ovh/design-system/issues/32)) ([bace87e](https://github.com/ovh/design-system/commit/bace87e82c3fad0315043698a563204f86f7cf5c))
* **button:** fix width issue, ellipsis when flex & typo for lg ([#16](https://github.com/ovh/design-system/issues/16)) ([bb32708](https://github.com/ovh/design-system/commit/bb32708531bdc3fc2eefe62237370ab106726c26))
* **button:** remove extra buttons on Storybook story ([#6](https://github.com/ovh/design-system/issues/6)) ([3735e04](https://github.com/ovh/design-system/commit/3735e0475af5c961b58f8915ab2dc75502cf7a26))
* **range:** wrong color when range is in error ([#4](https://github.com/ovh/design-system/issues/4)) ([56207e5](https://github.com/ovh/design-system/commit/56207e568de76db45df3a88204661bbd60706cb7))


### Features

* **component.tabs:** Add new component tabs ([#13](https://github.com/ovh/design-system/issues/13)) ([e73b220](https://github.com/ovh/design-system/commit/e73b220bb287ad2f0233297ad4477134af91947b))
* **doc:** add some fixes to troubleshooting ([#12](https://github.com/ovh/design-system/issues/12)) ([80525e6](https://github.com/ovh/design-system/commit/80525e66b293ef4b987863e3aed1afc9a8fd34d2))
* **doc:** update contributing doc ([#7](https://github.com/ovh/design-system/issues/7)) ([bc1b05b](https://github.com/ovh/design-system/commit/bc1b05bc0417e611f777732c405e3a73fb033b99))
* **doc:** update what is new ([#33](https://github.com/ovh/design-system/issues/33)) ([b4b3404](https://github.com/ovh/design-system/commit/b4b3404bf659d13bac2c30a6953f2b5242559e20))
* **generator:** add typedoc and tsconfig generation ([#19](https://github.com/ovh/design-system/issues/19)) ([928f881](https://github.com/ovh/design-system/commit/928f8815b0a183694d48cb1ca63c810d7cbf52ad))





[Latest version](https://ovhcloud.design/latest/?path=/docs/design-system-changelog--page)


## [12.0.5](https://ovhcloud.design/v12.0.5/?path=/docs/design-system-changelog--page) (2023-04-28)
[compare](https://github.com/ovh/design-system/compare/v12.0.4...v12.0.5)

### Bug Fixes

* **global:** rm forbidden word artifactory ([#30](https://github.com/ovh/design-system/issues/30)) ([7402169](https://github.com/ovh/design-system/commit/740216971f6162820f5b6488251d92fc4caf4d2c))





[Latest version](https://ovhcloud.design/latest/?path=/docs/design-system-changelog--page)


## [12.0.4](https://ovhcloud.design/v12.0.4/?path=/docs/design-system-changelog--page) (2023-04-28)
[compare](https://github.com/ovh/design-system/compare/v12.0.3...v12.0.4)

### Bug Fixes

* **button:** submit button when in form ([#27](https://github.com/ovh/design-system/issues/27)) ([52a6f55](https://github.com/ovh/design-system/commit/52a6f558a6d252ae15aa12ee82185c9ffc782c23))
* **quantity:** disable button when min input is 0 ([#26](https://github.com/ovh/design-system/issues/26)) ([1255a10](https://github.com/ovh/design-system/commit/1255a105ea318452d22b282ee01d0ab3bb3a5d60))
* **quantity:** fix osds-input type in quantity ([#22](https://github.com/ovh/design-system/issues/22)) ([c130868](https://github.com/ovh/design-system/commit/c1308680b61850e16b761e8a5a61482364995759))
* **testing:** fix imported cmpts screenshot tests ([#25](https://github.com/ovh/design-system/issues/25)) ([5aa963a](https://github.com/ovh/design-system/commit/5aa963ae85e4bb802830bbe973f87057fe008a56))



[Latest version](https://ovhcloud.design/latest/?path=/docs/design-system-changelog--page)


## [12.0.3](https://ovhcloud.design/v12.0.3/?path=/docs/design-system-changelog--page) (2023-02-28)
[compare](https://github.com/ovh/design-system/compare/v12.0.2...v12.0.3)

**Note:** Version bump only for package ods







[Latest version](https://ovhcloud.design/latest/?path=/docs/design-system-changelog--page)


## [12.0.2](https://ovhcloud.design/v12.0.2/?path=/docs/design-system-changelog--page) (2023-02-28)
[compare](https://github.com/ovh/design-system/compare/v12.0.1...v12.0.2)

### Bug Fixes

* **ods:** update generate doc script for releasing ([ce6cdf0](https://github.com/ovh/design-system/commit/ce6cdf0c95be9eb7d478c0a2a609f073392052ce))





[Latest version](https://ovhcloud.design/latest/?path=/docs/design-system-changelog--page)


## [12.0.1](https://ovhcloud.design/v12.0.1/?path=/docs/design-system-changelog--page) (2023-02-28)
[compare](https://github.com/ovh/design-system/compare/v12.0.0...v12.0.1)

### Bug Fixes

* **ods:** update generate doc script for releasing ([96e4e81](https://github.com/ovh/design-system/commit/96e4e8132908ba6cf0c0cbf8211110f9e51b5d4d))





[Latest version](https://ovhcloud.design/latest/?path=/docs/design-system-changelog--page)


## [12.0.0](https://ovhcloud.design/v12.0.0/?path=/docs/design-system-changelog--page) (2023-02-27)
12.0.0

### Bug Fixes

* **ods:** some obsolete links in readme ([a9cbadb](https://github.com/ovh/design-system/commit/a9cbadb177652b51a80d9b1149ee32071ccfe39d))



[Latest version](https://ovhcloud.design/latest/?path=/docs/design-system-changelog--page)
`,c=e(a(),1),l=e=>o.Children.toArray(e).map(e=>typeof e==`string`?e:(0,o.isValidElement)(e)?l(e.props.children):``).join(``),u={h1:({children:e})=>l(e)===`Change Log`?null:(0,c.jsx)(r,{content:e,label:l(e),level:2}),h2:({children:e})=>(0,c.jsx)(r,{content:e,label:l(e),level:2}),h3:({children:e})=>(0,c.jsx)(r,{label:l(e),level:3})},d=()=>(0,c.jsx)(i,{children:(0,c.jsx)(n,{component:u,content:s})});export{d as default};