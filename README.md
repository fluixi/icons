# Fluixi Icons

[![npm](https://img.shields.io/npm/v/@fluixi-icons/icons?color=0f9f87&label=npm)](https://www.npmjs.com/package/@fluixi-icons/icons)
[![MIT license](https://img.shields.io/badge/license-MIT-4d7c0f)](./LICENSE)

Ten icon sets, more than 39,000 icons, packaged for the web: SVG strings with named exports, JSX components, SVG sprites and CDN bundles. Every format tree-shakes, so an app ships only the icons it imports.

## Packages

| Package | |
| --- | --- |
| [`@fluixi-icons/icons`](packages/icons-api) | SVG strings, sprites, manifests and CDN bundles for every set. |
| [`@fluixi-icons/ui`](packages/icons-jsx) | One JSX component per icon. |
| [`@fluixi-icons/elements`](packages/icons-elements) | Native custom elements: one per icon, or `<fx-icon>`. |
| `@fluixi-icons/icon-{set}` | The raw data of one set, which the two packages above are built from. |

## Usage

```sh
npm i @fluixi-icons/icons
```

```ts
import { LuActivity } from '@fluixi-icons/icons/lucide';
import { HiHome } from '@fluixi-icons/icons/heroicons/24/outline';

element.innerHTML = LuActivity; // '<svg ...>...</svg>'
```

With JSX:

```sh
npm i @fluixi-icons/ui
```

```jsx
import { LuActivity } from '@fluixi-icons/ui/lucide';

<LuActivity size={20} />
```

As custom elements, with no framework:

```js
import { defineIcons } from '@fluixi-icons/elements';
import { LuActivity } from '@fluixi-icons/elements/lucide';

defineIcons(LuActivity);
```

```html
<lu-activity size="20"></lu-activity>
```

Each package README covers sprites, manifests and the CDN bundles.

## Icon sets

Names are the set prefix plus the icon's name in PascalCase: `activity` in Lucide is `LuActivity`. A set with variants is imported per variant, as in `@fluixi-icons/icons/tabler/outline`.

| Set | Route | Prefix | Variants | Icon license |
| --- | --- | --- | --- | --- |
| Lucide | `lucide` | `Lu` | one | [ISC](https://lucide.dev) |
| Tabler Icons | `tabler` | `Tr` | `filled`, `outline` | [MIT](https://tabler.io/icons) |
| Heroicons | `heroicons` | `Hi` | `24/outline`, `24/solid`, `20/solid`, `16/solid` | [MIT](https://heroicons.com) |
| Font Awesome Free | `font-awesome` | `Fa` | `solid`, `regular`, `brands` | [CC BY 4.0](https://fontawesome.com) |
| Material Design Icons | `material-design` | `Md` | `filled`, `outlined`, `round`, `sharp`, `two-tone` | [Apache-2.0](https://fonts.google.com/icons) |
| Remix Icon | `remix` | `Ri` | one | [Apache-2.0 (v4.8.0)](https://remixicon.com) |
| Phosphor Icons | `phosphor` | `Ph` | `regular`, `fill`, `bold`, `light`, `thin`, `duotone` | [MIT](https://phosphoricons.com) |
| Bootstrap Icons | `bootstrap` | `Bi` | one | [MIT](https://icons.getbootstrap.com) |
| Iconoir | `iconoir` | `Io` | `regular`, `solid` | [MIT](https://iconoir.com) |
| Icons collected for Fluixi | `internal` | `Fx` | `filled`, `outline` | per icon, mostly from [SVG Repo](https://www.svgrepo.com) |

Remix Icon is pinned to v4.8.0, its last release under Apache-2.0. Later releases use the Remix Icon License, which does not allow redistributing the icons in another icon library.

## Development

The icons are fetched from their upstream repositories at build time; generated files are not committed.

```sh
pnpm install
pnpm fetch:icons   # clone the upstream repositories into tmp-icons/
pnpm copy-icons    # copy their SVGs into packages/icons/
pnpm generate      # write the per-set modules
pnpm sprites       # write the sprite sheets
pnpm build         # build the data packages, CDN bundles and the three umbrella packages
pnpm check:exports # fail if a package export points at a missing file
pnpm test          # test the custom elements
```

Set `ICON_SETS` to work on a few sets, for example `ICON_SETS=lucide,bootstrap pnpm generate`.

Releases go through [Changesets](https://github.com/changesets/changesets): add one with `pnpm changeset`, and merging the Version Packages pull request publishes to npm. See the [contributing guide](https://github.com/fluixi/.github/blob/main/CONTRIBUTING.md).

## License

The code is [MIT](https://github.com/fluixi/icons/blob/main/LICENSE) © Ibrahima Touré. Each icon keeps its upstream license, listed per set above; the SVG strings carry it in a comment.
