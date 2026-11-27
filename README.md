# Fluixi Icons

[![npm](https://img.shields.io/npm/v/@fluixi-icons/icons?color=0f9f87&label=npm)](https://www.npmjs.com/package/@fluixi-icons/icons)
[![MIT license](https://img.shields.io/badge/license-MIT-4d7c0f)](./LICENSE)

Fourteen icon sets, nearly 70,000 icons, packaged for the web: SVG strings with named exports, JSX components, SVG sprites and CDN bundles. Every format tree-shakes, so an app ships only the icons it imports.

## Packages

| Package | |
| --- | --- |
| [`@fluixi-icons/icons`](packages/icons-api) | SVG strings, sprites, manifests and CDN bundles for every set. |
| [`@fluixi-icons/jsx`](packages/icons-jsx) | One JSX component per icon. |
| [`@fluixi-icons/elements`](packages/icons-elements) | Native custom elements: one per icon, or `<flx-icon>`. |
| `@fluixi-icons/icon-{set}` | The raw data of one set, which the two packages above are built from. |

## Which package

| You are building | Use |
| --- | --- |
| A Fluixi, React or Preact app | [`@fluixi-icons/jsx`](packages/icons-jsx), JSX components |
| Plain HTML, Vue, Svelte, Lit, Angular, or several frameworks at once | [`@fluixi-icons/elements`](packages/icons-elements), custom elements |
| An icon named by data at runtime | `<flx-icon>` from `@fluixi-icons/elements` |
| Pages rendered on the server | `renderIcon` from `@fluixi-icons/elements` |
| Raw markup: `innerHTML`, canvas, emails, `data:` URLs | [`@fluixi-icons/icons`](packages/icons-api), SVG strings |
| One icon repeated many times | Sprites from `@fluixi-icons/icons` |
| An icon picker or search | Manifests from `@fluixi-icons/icons` |

The `@fluixi-icons/icon-*` packages are the raw data the others are built from; apps do not need them.

### In a JSX app

```sh
npm i @fluixi-icons/jsx
```

```jsx
import { LuActivity } from '@fluixi-icons/jsx/lucide';

<button><LuActivity size={16} /> Activity</button>
```

Your bundler compiles the components with the app's own JSX, and only the icons you import ship.

### Without a build step

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@fluixi-icons/elements/dist/lucide/cdn.js"></script>

<lu-activity size="20"></lu-activity>
```

The script defines every icon of the route, close to 1 MB for the larger ones: right for prototypes, docs and internal tools.

### With a bundler, in any framework or none

```sh
npm i @fluixi-icons/elements
```

```js
import { defineIcons } from '@fluixi-icons/elements';
import { LuActivity, LuHouse } from '@fluixi-icons/elements/lucide';

defineIcons(LuActivity, LuHouse);
```

```html
<lu-house label="Home"></lu-house>
```

They are standard HTML elements, so the same icons work in every framework on the page. Only the icons passed to `defineIcons` ship.

Call `defineIcons` once, at startup: list the app's icons in one module, `icons.js`, and import it from the entry file. Elements already in the page are drawn when it runs, and elements added later as they are inserted. A component can also define the icons it uses in its own module, since defining an icon twice does nothing.

### An icon chosen at runtime

```js
import { register } from '@fluixi-icons/elements';
import { LuActivity, LuHouse, LuSettings } from '@fluixi-icons/elements/lucide';

register(LuActivity, LuHouse, LuSettings); // the icons your data may name
```

```html
<flx-icon name="lu-settings"></flx-icon>
```

`name` can come from a database, a CMS or a user setting. When it can be any icon of a set, load that route's `cdn.js` instead.

Call `register` once at startup, like `defineIcons`. An `<flx-icon>` whose icon is not registered yet stays empty and draws as soon as it is.

### Server rendering

```js
import { renderIcon } from '@fluixi-icons/elements';
import { LuHouse } from '@fluixi-icons/elements/lucide';

const html = `<a href="/">${renderIcon(LuHouse, { size: 20, label: 'Home' })} Home</a>`;
```

The icon is in the HTML before any script runs. Call `renderIcon` wherever the server writes an icon: it returns a string and keeps no state.

To have the icons respond to attribute changes after the page loads, also call `defineIcons` once in the browser. The elements keep the server markup and render again only when an attribute changes; without it they stay static SVG. On the server, `defineIcons` and `register` do nothing, so shared code can call them.

### Raw SVG markup

```sh
npm i @fluixi-icons/icons
```

```ts
import { LuActivity } from '@fluixi-icons/icons/lucide';

element.innerHTML = LuActivity;
image.src = `data:image/svg+xml,${encodeURIComponent(LuActivity)}`;
```

### The same icon many times

```html
<svg width="16" height="16"><use href="/icons/lucide-sprite.svg#check" /></svg>
```

Serve `@fluixi-icons/icons/lucide/sprite.svg` from your public folder. The paths exist once in the page, and each use only references them, which suits tables and long lists.

### An icon picker

`@fluixi-icons/icons/lucide/manifest.json` lists every icon id of the set with its `viewBox`, and `all/manifest.json` every set's.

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
| Material Symbols | `material-symbols` | `Ms` | `outlined`, `outlined-filled`, `rounded`, `rounded-filled`, `sharp`, `sharp-filled` | [Apache-2.0](https://fonts.google.com/icons) |
| Simple Icons | `simple-icons` | `Si` | one | [CC0-1.0](https://simpleicons.org) |
| flag-icons | `flags` | `Fl` | `4x3`, `1x1` | [MIT](https://flagicons.lipis.dev) |
| Octicons | `octicons` | `Oc` | `16`, `24` | [MIT](https://primer.style/octicons) |
| Radix Icons | `radix` | `Rx` | one | [MIT](https://www.radix-ui.com/icons) |

Remix Icon is pinned to v4.8.0, its last release under Apache-2.0. Later releases use the Remix Icon License, which does not allow redistributing the icons in another icon library.

Simple Icons are brand logos: each brand keeps its trademark, so check the [Simple Icons disclaimer](https://github.com/simple-icons/simple-icons/blob/develop/DISCLAIMER.md) before using one. Flags keep their own colours; every other set follows the text colour.

## Development

The icons are fetched from their upstream repositories at build time, at each library's latest GitHub release; Material Design follows its default branch, whose releases stopped in 2020, and Remix Icon is pinned to v4.8.0. Generated files are not committed, and every release generates from what it fetched.

```sh
pnpm install
pnpm fetch:icons   # clone each library at the version in upstream-versions.json
pnpm copy-icons    # copy their SVGs into packages/icons/
pnpm generate      # write the per-set modules
pnpm sprites       # write the sprite sheets
pnpm build         # build the data packages, CDN bundles and the three umbrella packages
pnpm check:exports # fail if a package export points at a missing file
pnpm test          # test the custom elements
```

`upstream-versions.json` records the release, or commit, each library is built from. `pnpm update:upstream` moves it to the latest versions; a weekly workflow does the same and opens a pull request with a changeset when a library has a new release.

Set `ICON_SETS` to work on a few sets, for example `ICON_SETS=lucide,bootstrap pnpm generate`.

Releases go through [Changesets](https://github.com/changesets/changesets): add one with `pnpm changeset`, and merging the Version Packages pull request publishes to npm. See the [contributing guide](https://github.com/fluixi/.github/blob/main/CONTRIBUTING.md).

## License

The code is [MIT](https://github.com/fluixi/icons/blob/main/LICENSE) © Ibrahima Touré. Each icon keeps its upstream license, listed per set above; the SVG strings carry it in a comment.
