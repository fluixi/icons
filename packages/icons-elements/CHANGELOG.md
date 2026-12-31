# @fluixi-icons/elements

## 0.0.6

## 0.0.5

### Patch Changes

- 80dabba: The library now provides a custom element for each icon (e.g., `<lu-house>`), a generic `<flx-icon name="lu-house">` element with `register`, `defineIcons` and `renderIcon` for server rendering, and adds five sets (Material Symbols, Simple Icons, flag-icons, Octicons, Radix Icons). Import from `@fluixi-icons/jsx` instead of `@fluixi-icons/ui`, use `<flx-icon>` instead of `<fx-icon>`, and remove any usage of the internal Fx icon set or the `all/` entry. Remix Icon is pinned to v4.8.0, its last Apache-2.0 release, and Iconoir regular icons draw again.
