import { Dynamic } from '@fluixi/core';
import { useNavigate } from '@fluixi/start/router';
import { seo } from '@fluixi/start/head';
import { Button } from '@fluixi-ui/button';
import { Input } from '@fluixi-ui/input';
import { ToggleGroup, ToggleGroupItem } from '@fluixi-ui/toggle-group';
import { useAppearance } from '@fluixi-ui/theme';
import { SiteHeader } from '../site-header.js';
import { paths } from '../lib/paths.js';
import { DEMO, DEMO_SETS, MARQUEE, SETS, VOICES, type DemoSet, LuSearch, LuStar, LuZap, LuHeart, LuCloud } from '../home/icons.js';

const TOTAL = '69,653';
const NAV_LABELS = ['Home', 'Projects', 'Calendar', 'Messages', 'Media', 'Settings'];
const TOOLBAR_LABELS = ['Notifications', 'New project', 'Account'];
const CARDS = [
  { title: 'Launch site', meta: '12 tasks · due Friday' },
  { title: 'Photo shoot', meta: '48 files' },
  { title: 'Release notes', meta: 'Draft' },
];
const PACKAGES = [
  {
    pkg: '@fluixi-icons/jsx',
    code: "import { LuHouse } from '@fluixi-icons/jsx/lucide';\n\n<LuHouse size={20} />",
  },
  {
    pkg: '@fluixi-icons/elements',
    code: "import { defineIcons } from '@fluixi-icons/elements';\nimport { LuHouse } from '@fluixi-icons/elements/lucide';\n\ndefineIcons(LuHouse);\n\n<lu-house size=\"20\"></lu-house>",
  },
  {
    pkg: '@fluixi-icons/icons',
    code: "import { LuHouse } from '@fluixi-icons/icons/lucide';\n\nelement.innerHTML = LuHouse;",
  },
] as const;
const POPULAR = ['home', 'arrow', 'user', 'settings', 'github'];

export default function Home() {
  seo({
    title: 'Fluixi Icons',
    description: `${TOTAL} open-source icons from fourteen sets, as SVG strings, JSX components and custom elements.`,
  });
  const navigate = useNavigate();
  const appearance = useAppearance();
  // Each area that sets its scheme also names the accent: the tokens read both from it.
  const accent = () => appearance.accent.value();
  const query = $signal('');
  const demoSet = $signal<DemoSet>('Lucide');
  const pkg = $signal<string>(PACKAGES[0].pkg);
  const demo = $memo(() => DEMO[demoSet()]);
  const code = $memo(() => PACKAGES.find((p) => p.pkg === pkg())?.code ?? '');

  const search = (event: SubmitEvent) => {
    event.preventDefault();
    navigate(paths.icons(query().trim()));
  };

  return (
    <div data-theme="light" data-accent={accent()}>
      <SiteHeader />

      <section class="fi-hero" data-theme="dark" data-accent={accent()}>
        <span class="fi-float" aria-hidden="true" style="left:8%;top:120px;--fi-r:-12deg"><LuStar size={44} /></span>
        <span class="fi-float" aria-hidden="true" style="right:10%;top:96px;--fi-r:10deg;animation-delay:-2s"><LuZap size={52} /></span>
        <span class="fi-float" aria-hidden="true" style="left:16%;top:300px;--fi-r:8deg;animation-delay:-4s"><LuHeart size={36} /></span>
        <span class="fi-float" aria-hidden="true" style="right:17%;top:280px;--fi-r:-6deg;animation-delay:-1s"><LuCloud size={40} /></span>

        <div class="fi-hero-copy">
          <p class="fi-eyebrow" style="color:var(--fi-glow)">{TOTAL} icons · 14 open-source sets · 3 formats</p>
          <h1>Every icon your<br />interface will need.</h1>
          <p class="fi-lead" style="margin-inline:auto;color:#a9bdb7;max-width:620px">
            Lucide, Material Symbols, Phosphor, Tabler and ten more, as SVG strings, JSX components and native
            custom elements. Import one icon, ship one icon.
          </p>
          <form role="search" class="fi-search" data-theme="light" data-accent={accent()} onSubmit={search}>
            <div style="display:flex;align-items:center;gap:8px">
              <div style="flex:1;min-width:0">
                <Input
                  type="search"
                  aria-label="Search icons"
                  placeholder={`Search ${TOTAL} icons`}
                  value={query()}
                  onInput={(event: InputEvent) => query.set((event.currentTarget as HTMLInputElement).value)}
                  leading={<LuSearch size={20} aria-hidden="true" />}
                />
              </div>
              <Button type="submit" size="lg">Search</Button>
            </div>
          </form>
          <p class="fi-popular">
            Popular:
            <For each={POPULAR}>{(word) => <Link href={paths.icons(word)}>{word}</Link>}</For>
          </p>
        </div>

        <div class="fi-marquee" aria-hidden="true">
          <For each={MARQUEE}>
            {(row) => (
              <div class="fi-marquee-row">
                <div class="fi-marquee-track">
                  <For each={[...row, ...row]}>
                    {(Icon) => (
                      <div class="fi-cell"><Dynamic component={Icon} size={26} /></div>
                    )}
                  </For>
                </div>
              </div>
            )}
          </For>
        </div>
      </section>

      <section class="fi-wrap" style="padding-block:112px 40px;display:flex;flex-wrap:wrap;gap:56px;align-items:center">
        <div style="flex:1 1 420px;min-width:0">
          <p class="fi-eyebrow">ONE ICON, MANY VOICES</p>
          <h2 class="fi-h2">Pick the style.<br />Keep the meaning.</h2>
          <p class="fi-lead">
            Outline, bold, filled, rounded or sharp: fourteen sets give the same idea a voice that fits your
            product. Switching costs one import.
          </p>
        </div>
        <div style="flex:1 1 340px;display:flex;justify-content:center">
          <div class="fi-voice">
            <For each={VOICES}>
              {(voice, index) => (
                <div class="fi-voice-item" style={`animation-delay:${index() * 2}s`}>
                  <Dynamic component={voice.Icon} size={120} aria-hidden="true" />
                  <span>{voice.set}</span>
                </div>
              )}
            </For>
          </div>
        </div>
      </section>

      <section id="demo" class="fi-wrap" style="padding-block:80px">
        <p class="fi-eyebrow">SEE THEM AT WORK</p>
        <h2 class="fi-h2">Try a set on a real interface.</h2>
        <div style="margin-top:28px">
          <ToggleGroup type="single" aria-label="Icon set" value={demoSet()} onChange={(value: string) => value && demoSet.set(value as DemoSet)}>
            <For each={DEMO_SETS}>{(name) => <ToggleGroupItem value={name}>{name}</ToggleGroupItem>}</For>
          </ToggleGroup>
        </div>
        <div class="fi-demo">
          <aside class="fi-demo-nav" aria-label="Demo navigation">
            <Index each={NAV_LABELS}>
              {(label, index) => (
                <div classList={{ 'fi-on': index === 1 }}>
                  <Dynamic component={demo().nav[index]} size={22} aria-hidden="true" />
                  {label()}
                </div>
              )}
            </Index>
          </aside>
          <div class="fi-demo-main">
            <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">
              <div style="flex:1 1 260px;display:flex;align-items:center;gap:10px;border:1px solid #dbe5e1;border-radius:12px;padding:12px 14px;color:#6b827c">
                <Dynamic component={demo().search} size={20} aria-hidden="true" />
                Search projects
              </div>
              <Index each={TOOLBAR_LABELS}>
                {(label, index) => (
                  <Button variant="outline" aria-label={label()}>
                    <Dynamic component={demo().toolbar[index]} size={20} aria-hidden="true" />
                  </Button>
                )}
              </Index>
            </div>
            <div class="fi-demo-cards">
              <Index each={CARDS}>
                {(card, index) => (
                  <div class="fi-demo-card">
                    <div class="fi-demo-card-icon"><Dynamic component={demo().cards[index]} size={22} aria-hidden="true" /></div>
                    <p style="margin:16px 0 4px;font-weight:600;font-size:16px">{card().title}</p>
                    <p style="margin:0;font-size:14px;color:#6b827c">{card().meta}</p>
                  </div>
                )}
              </Index>
            </div>
          </div>
        </div>
      </section>

      <section class="fi-dark" data-theme="dark" data-accent={accent()}>
        <div class="fi-wrap" style="padding-block:104px;display:flex;flex-wrap:wrap;gap:56px">
          <div style="flex:1 1 360px;min-width:0">
            <p class="fi-eyebrow" style="color:var(--fi-glow)">THREE WAYS IN</p>
            <h2 class="fi-h2">Your stack,<br />your format.</h2>
            <p class="fi-lead">
              Components for JSX apps, custom elements for every framework or none, raw SVG for servers and
              canvases. Each one tree-shakes.
            </p>
          </div>
          <div style="flex:1.4 1 520px;min-width:0;display:flex;flex-direction:column;gap:12px">
            <ToggleGroup type="single" aria-label="Package" value={pkg()} onChange={(value: string) => value && pkg.set(value)}>
              <For each={PACKAGES}>{(p) => <ToggleGroupItem value={p.pkg}>{p.pkg}</ToggleGroupItem>}</For>
            </ToggleGroup>
            <pre class="fi-code">{code()}</pre>
          </div>
        </div>
      </section>

      <section class="fi-wrap" style="padding-block:104px">
        <p class="fi-eyebrow">FOURTEEN SETS</p>
        <h2 class="fi-h2">Open source, licensed per set.</h2>
        <div class="fi-sets">
          <For each={SETS}>
            {(set) => (
              <Link href={paths.set(set.id)} class="fi-set" style={`background:${set.tint}`}>
                <div class="fi-set-icons" style={`color:${set.ink}`}>
                  <Dynamic component={set.Icon} size={30} aria-hidden="true" />
                </div>
                <h3>{set.name}</h3>
                <p>{set.meta}</p>
              </Link>
            )}
          </For>
        </div>
      </section>

      <section class="fi-wrap" style="padding-bottom:112px">
        <div class="fi-cta">
          <div style="flex:1 1 420px">
            <h2 class="fi-h2" style="font-size:42px">Find your icon in seconds.</h2>
            <p style="margin:12px 0 0;font-size:18px;opacity:.9">Search every set at once, then copy the import, the tag or the SVG.</p>
          </div>
          <Link href={paths.icons()} data-variant="solid" data-size="lg" style="background:#0b1412;color:#ffffff;text-decoration:none;font-weight:600;padding:18px 28px;border-radius:14px">
            Browse {TOTAL} icons
          </Link>
        </div>
      </section>

      <footer class="fi-footer">
        <div class="fi-wrap" style="padding-block:32px;display:flex;flex-wrap:wrap;gap:20px;justify-content:space-between">
          <span>MIT © Ibrahima Touré. Each icon keeps its set's license.</span>
          <span style="display:flex;gap:20px">
            <a href={paths.github}>GitHub</a>
            <a href={paths.fluixi}>Fluixi</a>
            <a href={paths.docs}>Docs</a>
          </span>
        </div>
      </footer>
    </div>
  );
}
