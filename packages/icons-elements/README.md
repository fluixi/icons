# @fluixi-icons/elements

Every icon of the [Fluixi icon sets](https://github.com/fluixi/icons#icon-sets) as a native custom element, with no framework and no dependency. Use one element per icon, `<lu-activity>`, or the generic `<flx-icon name="lu-activity">`.

## Install

```sh
npm i @fluixi-icons/elements
```

## One element per icon

```js
import { defineIcons } from '@fluixi-icons/elements';
import { LuActivity, LuHouse } from '@fluixi-icons/elements/lucide';

defineIcons(LuActivity, LuHouse);
```

```html
<lu-activity></lu-activity>
<lu-house size="24" label="Home"></lu-house>
```

Each icon is a plain object, and nothing is defined until you call `defineIcons`, so bundlers keep only the icons you import.

Tags are the set prefix, the variant, then the icon name: `lu-activity`, `hi-24-solid-home`, `ph-bold-house`, `fa-brands-github`. The variant keeps tags unique where variants share names.

## `<flx-icon>`

```js
import { register } from '@fluixi-icons/elements';
import { PhHouseBold } from '@fluixi-icons/elements/phosphor/bold';

register(PhHouseBold);
```

```html
<flx-icon name="ph-bold-house" size="20"></flx-icon>
```

`name` takes the same tag names. `register` makes icons available to `<flx-icon>` without defining their own tags; `defineIcons` does both. An `<flx-icon>` whose icon is registered later renders at that point.

## Where to call it

| Function | When | Where |
| --- | --- | --- |
| `defineIcons` | Once, at startup | One `icons.js` listing the app's icons, imported by the entry file. Defining an icon twice does nothing, so a component may also define its own icons. |
| `register` | Once, at startup | The same module, for the icons `<flx-icon>` may be asked for. |
| `renderIcon` | Each icon you output | Server templates. It returns a string and keeps no state. |
| `cdn.js` | Once per page | A `<script type="module">` in the page head, for pages without a build step. |

```js
// icons.js, imported once by the app's entry
import { defineIcons, register } from '@fluixi-icons/elements';
import { LuActivity, LuHouse, LuSettings, LuUser } from '@fluixi-icons/elements/lucide';

defineIcons(LuActivity, LuHouse); // used as <lu-activity>, <lu-house>
register(LuSettings, LuUser);     // named by data: <flx-icon name="lu-settings">
```

Order does not matter. Elements already in the page draw when their icon is defined or registered, and elements added later draw as they are inserted. On the server, `defineIcons` and `register` do nothing, so code shared with the server can call them.

## Attributes

| Attribute | |
| --- | --- |
| `size` | Width and height. Default `1em`, so the icon follows the font size. |
| `label` | Accessible name. Without it the icon is decorative and hidden from assistive technology. |
| `name` | `<flx-icon>` only: the icon's tag name. |

The SVG renders in the light DOM and uses `currentColor`: style it with `color` and any CSS that targets `svg`.

## Server rendering

`renderIcon` returns the icon's markup, SVG included, for server templates:

```js
import { renderIcon } from '@fluixi-icons/elements';

renderIcon(LuActivity, { size: 20, label: 'Activity' });
// '<lu-activity size="20" label="Activity"><svg ...>...</svg></lu-activity>'

renderIcon(LuActivity, { as: 'flx-icon' });
// '<flx-icon name="lu-activity"><svg ...>...</svg></flx-icon>'
```

The icon shows before any script runs. When the element is defined in the browser it keeps that SVG, and only renders again when an attribute changes.

## Without a build step

Each route has a module script that defines all of its icons:

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@fluixi-icons/elements/dist/lucide/cdn.js"></script>
<lu-activity></lu-activity>
```

It loads the whole route, close to 1 MB for the larger ones. A set with variants, such as `heroicons`, defines every variant.

## License

The code is [MIT](https://github.com/fluixi/icons/blob/main/LICENSE) © Ibrahima Touré. Each icon keeps its upstream license, listed in the [repository README](https://github.com/fluixi/icons#icon-sets).
