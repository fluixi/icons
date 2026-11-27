# @fluixi-icons/icons

SVG icon strings for 14 icon sets, with sprites, manifests and CDN bundles. Each icon is a named export, so bundlers keep only the ones you import.

## Install

```sh
npm i @fluixi-icons/icons
```

## SVG strings

```ts
import { LuActivity } from '@fluixi-icons/icons/lucide';
import { FaGithub } from '@fluixi-icons/icons/font-awesome/brands';

element.innerHTML = LuActivity;
```

The icons use `currentColor`, so they take the surrounding text colour. Import a set with variants per variant: `@fluixi-icons/icons/phosphor/bold`.

## Sprites

Every set ships one sprite sheet, with a `<symbol>` per icon whose id is the icon's kebab-case name:

```html
<svg width="24" height="24"><use href="/icons/lucide-sprite.svg#activity" /></svg>
```

Copy `@fluixi-icons/icons/lucide/sprite.svg` to your public folder to serve it.

`@fluixi-icons/icons/lucide/manifest.json` maps each icon id to its `viewBox`. `all/manifest.json` holds every set's manifest, keyed by set.

## CDN bundles

`@fluixi-icons/icons/lucide/registry` (also exported as `./lucide/cdn`) is a standalone script that adds the set's SVG strings to `window.FLUIXI_ICONS`. Load it without a build step:

```html
<script src="https://cdn.jsdelivr.net/npm/@fluixi-icons/icons/dist/lucide/registry.js"></script>
```


## Sets

| Set | Import from | Prefix |
| --- | --- | --- |
| Lucide | `@fluixi-icons/icons/lucide` | `Lu` |
| Tabler Icons | `@fluixi-icons/icons/tabler` + variant | `Tr` |
| Heroicons | `@fluixi-icons/icons/heroicons` + variant | `Hi` |
| Font Awesome Free | `@fluixi-icons/icons/font-awesome` + variant | `Fa` |
| Material Design Icons | `@fluixi-icons/icons/material-design` + variant | `Md` |
| Remix Icon | `@fluixi-icons/icons/remix` | `Ri` |
| Phosphor Icons | `@fluixi-icons/icons/phosphor` + variant | `Ph` |
| Bootstrap Icons | `@fluixi-icons/icons/bootstrap` | `Bi` |
| Iconoir | `@fluixi-icons/icons/iconoir` + variant | `Io` |
| Material Symbols | `@fluixi-icons/icons/material-symbols` + variant | `Ms` |
| Simple Icons | `@fluixi-icons/icons/simple-icons` | `Si` |
| flag-icons | `@fluixi-icons/icons/flags` + variant | `Fl` |
| Octicons | `@fluixi-icons/icons/octicons` + size | `Oc` |
| Radix Icons | `@fluixi-icons/icons/radix` | `Rx` |

Variants and icon licenses are listed in the [repository README](https://github.com/fluixi/icons#icon-sets).

## License

The code is [MIT](https://github.com/fluixi/icons/blob/main/LICENSE) © Ibrahima Touré. Each icon keeps its upstream license, listed in the repository README; the SVG strings carry it in a comment.
