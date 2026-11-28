import { seo } from '@fluixi/start/head';
import { useAppearance } from '@fluixi-ui/theme';
import { SiteHeader } from '../site-header.js';
import { paths } from '../lib/paths.js';

const GUIDES = [
  {
    id: 'choose',
    title: 'Which package',
    text: 'Three packages carry the same icons in three forms. Pick by where the icon is drawn.',
    rows: [
      ['A Fluixi, React or Preact app', '@fluixi-icons/jsx'],
      ['Plain HTML, Vue, Svelte, Lit, Angular, or several frameworks', '@fluixi-icons/elements'],
      ['An icon named by data at runtime', '<flx-icon> from @fluixi-icons/elements'],
      ['Pages rendered on the server', 'renderIcon from @fluixi-icons/elements'],
      ['Raw markup: innerHTML, canvas, emails, data: URLs', '@fluixi-icons/icons'],
      ['One icon repeated many times', 'Sprites from @fluixi-icons/icons'],
    ],
  },
  {
    id: 'jsx',
    title: 'In a JSX app',
    text: "One component per icon. Your bundler compiles them with the app's own JSX, and only the icons you import ship. size sets the width and height and defaults to 1em; every other prop goes to the <svg>.",
    code: "npm i @fluixi-icons/jsx\n\nimport { LuActivity } from '@fluixi-icons/jsx/lucide';\n\n<button><LuActivity size={16} /> Activity</button>",
  },
  {
    id: 'elements',
    title: 'Custom elements, with a bundler',
    text: 'Standard HTML elements, so the same icons work in every framework on the page. Call defineIcons once at startup, in one module that lists the icons the app uses: elements already in the page draw when it runs, and later ones as they are inserted. Defining an icon twice does nothing.',
    code: "npm i @fluixi-icons/elements\n\n// icons.js, imported once by the app's entry\nimport { defineIcons } from '@fluixi-icons/elements';\nimport { LuActivity, LuHouse } from '@fluixi-icons/elements/lucide';\n\ndefineIcons(LuActivity, LuHouse);\n\n<lu-house size=\"20\" label=\"Home\"></lu-house>",
  },
  {
    id: 'runtime',
    title: 'An icon chosen at runtime',
    text: '<flx-icon> draws any registered icon by name, so the name can come from a database, a CMS or a user setting. Register the icons your data may name, once at startup. An <flx-icon> whose icon is not registered yet stays empty and draws as soon as it is.',
    code: "import { register } from '@fluixi-icons/elements';\nimport { LuActivity, LuHouse, LuSettings } from '@fluixi-icons/elements/lucide';\n\nregister(LuActivity, LuHouse, LuSettings);\n\n<flx-icon name=\"lu-settings\"></flx-icon>",
  },
  {
    id: 'server',
    title: 'Server rendering',
    text: 'renderIcon returns the icon as HTML, SVG included, so it shows before any script runs. Call it wherever the server writes an icon: it returns a string and keeps no state. If the page also defines the element, it keeps that markup and renders again only when an attribute changes.',
    code: "import { renderIcon } from '@fluixi-icons/elements';\nimport { LuHouse } from '@fluixi-icons/elements/lucide';\n\nconst html = `<a href=\"/\">${renderIcon(LuHouse, { size: 20, label: 'Home' })} Home</a>`;",
  },
  {
    id: 'cdn',
    title: 'Without a build step',
    text: 'Each route has a module script that defines all of its icons. It loads the whole route, about 900 KB for Lucide and up to 3 MB for a Material Symbols style: right for prototypes, docs and internal tools.',
    code: '<script type="module" src="https://cdn.jsdelivr.net/npm/@fluixi-icons/elements/dist/lucide/cdn.js"></script>\n\n<lu-activity size="20"></lu-activity>',
  },
  {
    id: 'strings',
    title: 'Raw SVG markup',
    text: 'Every icon is also a plain string of SVG markup, for innerHTML, canvas, emails and data: URLs. Icons use currentColor, so they take the surrounding text colour.',
    code: "npm i @fluixi-icons/icons\n\nimport { LuActivity } from '@fluixi-icons/icons/lucide';\n\nelement.innerHTML = LuActivity;\nimage.src = `data:image/svg+xml,${encodeURIComponent(LuActivity)}`;",
  },
  {
    id: 'sprites',
    title: 'The same icon many times',
    text: 'Each set ships a sprite sheet with one <symbol> per icon, named by the icon\'s kebab-case id. Serve it from your public folder: the paths exist once in the page, and each use only references them.',
    code: '<svg width="16" height="16"><use href="/icons/lucide-sprite.svg#check" /></svg>',
  },
] as const;

const ATTRIBUTES = [
  ['size', 'Width and height. Default 1em, so the icon follows the font size.'],
  ['label', 'Accessible name. Without it the icon is decorative and hidden from assistive technology.'],
  ['name', '<flx-icon> only: the tag of a registered icon, lu-house for example.'],
];

export default function GuidesPage() {
  seo({ title: 'Guides · Fluixi Icons', description: 'Use Fluixi Icons as JSX components, custom elements or SVG strings.' });
  const appearance = useAppearance();
  return (
    <div data-theme="light" data-accent={appearance.accent.value()}>
      <SiteHeader />
      <div class="fi-wrap fi-guides">
        <nav class="fi-toc" aria-label="On this page">
          <p class="fi-filter-title">GUIDES</p>
          <For each={GUIDES}>{(guide) => <a href={`#${guide.id}`}>{guide.title}</a>}</For>
          <a href="#attributes">Element attributes</a>
        </nav>
        <article class="fi-guide-body">
          <h1 class="fi-h2">Guides</h1>
          <p class="fi-lead">
            How to use the icons in an app, on a page without a build step, or on the server. Every icon is in the{' '}
            <Link href={paths.icons()}>browser</Link>, with its import ready to copy.
          </p>
          <For each={GUIDES}>
            {(guide) => (
              <section id={guide.id}>
                <h2 class="fi-h3">{guide.title}</h2>
                <p class="fi-guide-text">{guide.text}</p>
                <Show when={'rows' in guide}>
                  <div class="fi-table" role="table" aria-label={guide.title}>
                    <For each={'rows' in guide ? guide.rows : []}>
                      {([need, use]) => (
                        <div class="fi-row fi-row-two" role="row">
                          <span role="cell">{need}</span>
                          <code role="cell">{use}</code>
                        </div>
                      )}
                    </For>
                  </div>
                </Show>
                <Show when={'code' in guide}>
                  <pre class="fi-code fi-guide-code">{'code' in guide ? guide.code : ''}</pre>
                </Show>
              </section>
            )}
          </For>
          <section id="attributes">
            <h2 class="fi-h3">Element attributes</h2>
            <p class="fi-guide-text">
              Every element takes these as attributes or as properties. The SVG renders in the light DOM and uses
              currentColor: style it with color and any CSS that targets svg.
            </p>
            <div class="fi-table" role="table" aria-label="Element attributes">
              <For each={ATTRIBUTES}>
                {([name, text]) => (
                  <div class="fi-row fi-row-two" role="row">
                    <code role="cell">{name}</code>
                    <span role="cell">{text}</span>
                  </div>
                )}
              </For>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
