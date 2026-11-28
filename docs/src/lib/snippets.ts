import type { IconEntry } from './icon-data.js';

export const SNIPPET_KINDS = ['JSX', 'Element', 'SVG string', 'SVG'] as const;
export type SnippetKind = (typeof SNIPPET_KINDS)[number];

/** How to use one icon, per package, plus its raw SVG. */
export function snippets(icon: IconEntry, svg: string): Record<SnippetKind, string> {
  const route = icon.variant ? `${icon.set}/${icon.variant}` : icon.set;
  return {
    JSX: `import { ${icon.name} } from '@fluixi-icons/jsx/${route}';\n\n<${icon.name} size={24} />`,
    Element: `import { defineIcons } from '@fluixi-icons/elements';\nimport { ${icon.name} } from '@fluixi-icons/elements/${route}';\n\ndefineIcons(${icon.name});\n\n<${icon.tag}></${icon.tag}>`,
    'SVG string': `import { ${icon.name} } from '@fluixi-icons/icons/${route}';`,
    SVG: svg.replace(/<!--[\s\S]*?-->\s*/g, ''),
  };
}
