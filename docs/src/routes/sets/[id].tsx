import { onMount } from '@fluixi/core';
import { useParams } from '@fluixi/start/router';
import { seo } from '@fluixi/start/head';
import { useAppearance } from '@fluixi-ui/theme';
import { register } from '@fluixi-icons/elements';
import { SiteHeader } from '../../site-header.js';
import { paths } from '../../lib/paths.js';
import SETS from '../../lib/sets.json';
import STATS from '../../generated/set-stats.json';
import UPSTREAM from '../../../../upstream-versions.json';

type Stats = Record<string, { total: number; variants: { variant: string; count: number }[] }>;

/** A release tag as written, a commit shortened. */
const version = (value: string | undefined) => (!value ? 'unknown' : /^[0-9a-f]{40}$/.test(value) ? value.slice(0, 7) : value);

export default function SetPage() {
  const params = useParams<{ id: string }>();
  const id = $memo(() => params().id ?? '');
  const appearance = useAppearance();
  const set = $memo(() => SETS.find((s) => s.id === id()));
  const stats = $memo(() => (STATS as Stats)[id()]);
  const upstream = $memo(() => (UPSTREAM as Record<string, string>)[`icon-${id()}`]);
  const sample = $signal<string[]>([]);

  const name = SETS.find((s) => s.id === id())?.name ?? 'Icon set';
  seo({ title: `${name} · Fluixi Icons`, description: `${name} icons as SVG strings, JSX components and custom elements.` });

  onMount(async () => {
    const byTag: Record<string, string> = await (await fetch(`/data/samples/${id()}.json`)).json();
    register(...Object.entries(byTag).map(([tag, svg]) => ({ tag, svg })));
    sample.set(Object.keys(byTag));
  });

  const route = (variant: string) => (variant ? `${id()}/${variant}` : id());

  return (
    <div data-theme="light" data-accent={appearance.accent.value()}>
      <SiteHeader />
      <Show when={set()} fallback={<p class="fi-empty">No icon set is called “{id()}”.</p>}>
        {(info) => (
          <section class="fi-wrap" style="padding-block:64px 104px">
            <p class="fi-eyebrow">
              <Link href={paths.sets()}>SETS</Link> / {info.id.toUpperCase()}
            </p>
            <h1 class="fi-h2">{info.name}</h1>
            <p class="fi-lead">
              {stats()?.total.toLocaleString('en-US')} icons, {info.styles}. Licensed {info.license} by their authors, see{' '}
              <a href={info.url}>{info.url.replace('https://', '')}</a>. Built from upstream {version(upstream())}.
            </p>

            <div class="fi-sample">
              <For each={sample()}>{(tag) => <flx-icon name={tag} size="28" />}</For>
            </div>
            <p style="margin:20px 0 0">
              <Link href={paths.setIcons(info.id)} data-variant="solid" style="text-decoration:none">Browse all {info.name} icons</Link>
            </p>

            <h2 class="fi-h3">Variants</h2>
            <div class="fi-table" role="table" aria-label="Variants">
              <div class="fi-row fi-row-head" role="row">
                <span role="columnheader">Variant</span>
                <span role="columnheader">Icons</span>
                <span role="columnheader">Import from</span>
              </div>
              <For each={stats()?.variants ?? []}>
                {(v) => (
                  <div class="fi-row" role="row">
                    <span role="cell">{v.variant || 'default'}</span>
                    <span role="cell">{v.count.toLocaleString('en-US')}</span>
                    <code role="cell">@fluixi-icons/jsx/{route(v.variant)}</code>
                  </div>
                )}
              </For>
            </div>
            <p class="fi-lead" style="font-size:15px">
              The same paths work with <code>@fluixi-icons/icons</code> and <code>@fluixi-icons/elements</code>. The raw data
              is <code>@fluixi-icons/icon-{info.id}</code>.
            </p>
          </section>
        )}
      </Show>
    </div>
  );
}
