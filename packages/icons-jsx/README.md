# @fluixi-icons/jsx

One JSX component per icon, for 14 icon sets. Components are named exports, so bundlers keep only the ones you import.

## Install

```sh
npm i @fluixi-icons/jsx
```

## Usage

```jsx
import { LuActivity } from '@fluixi-icons/jsx/lucide';
import { PhHouse } from '@fluixi-icons/jsx/phosphor/regular';

<LuActivity />
<PhHouse size={24} color="tomato" aria-label="Home" />
```

`size` sets the width and height and defaults to `1em`. Every other prop goes to the `<svg>` element.

The package ships `.jsx` files with no React import, and your bundler compiles them with its JSX transform. The SVG attributes use React's camelCase names (`strokeWidth`), so the components fit React, Preact and other runtimes that accept those names. `react` is an optional peer dependency.

Types for the props are in `@fluixi-icons/jsx/types` (`IconProps`).

## Sets

Import paths and names match [`@fluixi-icons/icons`](https://www.npmjs.com/package/@fluixi-icons/icons): `@fluixi-icons/jsx/{set}` or `@fluixi-icons/jsx/{set}/{variant}`, with the set prefix on each name. The [repository README](https://github.com/fluixi/icons#icon-sets) lists every set, prefix and variant.

## License

The code is [MIT](https://github.com/fluixi/icons/blob/main/LICENSE) © Ibrahima Touré. Each icon keeps its upstream license, listed in the repository README.
