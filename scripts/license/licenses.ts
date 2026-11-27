const LICENSES = {
    "icon-lucide": {
        name: "Lucide Icons",
        license: "ISC",
        url: "https://lucide.dev",
        copyright: "© Lucide Contributors",
        variants: [],
        size: []
    },
    "icon-heroicons": {
        name: "Heroicons",
        license: "MIT",
        url: "https://heroicons.com",
        copyright: "© Tailwind Labs, Inc.",
        variants: ["solid", "outline"],
        size: ["16", "20", "24"]
    },
    "icon-remix": {
        name: "Remix Icon",
        license: "Apache-2.0",
        url: "https://remixicon.com",
        copyright: "© Remix Design",
        variants: [],
        size: []
    },
    "icon-tabler":{
        name: "Tabler Icons",
        license: "MIT",
        url: "https://tablericons.com",
        copyright: "© Tabler Contributors",
        variants: ["filled", "outline"],
        size: []
    },
    "icon-material-design": {
        name: "Material Design Icons",
        license: "Apache-2.0",
        url: "https://fonts.google.com/icons",
        copyright: "© Google",
        variants: ["filled", "outlined", "round", "sharp", "two-tone"],
        size: []
    },
    "icon-font-awesome": {
        name: "Font Awesome Free",
        license: "CC BY 4.0",
        url: "https://fontawesome.com",
        copyright: "© 2025 Fonticons, Inc",
        variants: ["brands", "regular", "solid"],
        size: []
    },
    "icon-phosphor": {
        name: "Phosphor Icons",
        license: "MIT",
        url: "https://phosphoricons.com",
        copyright: "© 2023 Phosphor Icons",
        variants: ["bold", "duotone", "fill", "light", "regular", "thin"],
        size: []
    },
    "icon-bootstrap": {
        name: "Bootstrap Icons",
        license: "MIT",
        url: "https://icons.getbootstrap.com",
        copyright: "© 2019–2024 The Bootstrap Authors",
        variants: [],
        size: []
    },
    "icon-material-symbols": {
        name: "Material Symbols",
        license: "Apache-2.0",
        url: "https://fonts.google.com/icons",
        copyright: "© Google",
        variants: ["outlined", "outlined-filled", "rounded", "rounded-filled", "sharp", "sharp-filled"],
        size: []
    },
    "icon-simple-icons": {
        name: "Simple Icons",
        license: "CC0-1.0",
        url: "https://simpleicons.org",
        copyright: "© Simple Icons contributors",
        variants: [],
        size: []
    },
    "icon-flags": {
        name: "flag-icons",
        license: "MIT",
        url: "https://flagicons.lipis.dev",
        copyright: "© Panayiotis Lipiridis",
        variants: ["4x3", "1x1"],
        size: []
    },
    "icon-octicons": {
        name: "Octicons",
        license: "MIT",
        url: "https://primer.style/octicons",
        copyright: "© GitHub Inc.",
        variants: [],
        size: ["16", "24"]
    },
    "icon-radix": {
        name: "Radix Icons",
        license: "MIT",
        url: "https://www.radix-ui.com/icons",
        copyright: "© WorkOS",
        variants: [],
        size: []
    },
    "icon-iconoir": {
        name: "Iconoir",
        license: "MIT",
        url: "https://iconoir.com",
        copyright: "© 2021 Luca Burgio",
        variants: ["regular", "solid"],
        size: []
    },
} as const;

const LICENCES_VARIANTS = Array.from(
  new Set(
    Object.keys(LICENSES).flatMap((d) => [
      ...(LICENSES[d as keyof typeof LICENSES].variants as string[]),
      ...(LICENSES[d as keyof typeof LICENSES].size as string[]),
    ]),
  ),
);

export default LICENSES;
export { LICENSES, LICENCES_VARIANTS };
