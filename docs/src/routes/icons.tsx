import { onMount } from "@fluixi/core";
import { useSearchParams } from "@fluixi/start/router";
import { seo } from "@fluixi/start/head";
import { Button } from "@fluixi-ui/button";
import { Input } from "@fluixi-ui/input";
import { ToggleGroup, ToggleGroupItem } from "@fluixi-ui/toggle-group";
import { useAppearance } from "@fluixi-ui/theme";
import { register } from "@fluixi-icons/elements";
import { LuSearch } from "@fluixi-icons/jsx/lucide";
import { SiteHeader } from "../site-header.js";
import {
  loadIndex,
  loadRoute,
  type IconEntry,
  type IconIndex,
} from "../lib/icon-data.js";
import { snippets, SNIPPET_KINDS, type SnippetKind } from "../lib/snippets.js";

const PAGE = 240;
const SIZES = ["20", "24", "32"] as const;

export default function IconsPage() {
  seo({
    title: "Icons · Fluixi Icons",
    description: "Search 69,653 open-source icons from fourteen sets.",
  });
  const appearance = useAppearance();
  const accent = () => appearance.accent.value();
  const [params, setParams] = useSearchParams();
  const query = $memo(() => params().q ?? "");
  const set = $memo(() => params().set ?? "");

  const index = $signal<IconIndex | null>(null);
  const svgs = $signal<Record<string, string>>({});
  const loaded = $signal<ReadonlySet<number>>(new Set());
  const limit = $signal(PAGE);
  const size = $signal<string>("24");
  const selected = $signal<IconEntry | null>(null);
  const kind = $signal<SnippetKind>("JSX");

  onMount(() => {
    loadIndex().then((data) => index.set(data));
  });

  const results = $memo<IconEntry[]>(() => {
    const data = index();
    if (!data) return [];
    const words = query().toLowerCase().split(/\s+/).filter(Boolean);
    return data.icons.filter((icon) => {
      if (set() && icon.set !== set()) return false;
      return words.every(
        (word) =>
          icon.tag.includes(word) || icon.name.toLowerCase().includes(word),
      );
    });
  });
  const visible = $memo(() => results().slice(0, limit()));

  // The SVGs of a route arrive the first time one of its icons is shown.
  $effect(() => {
    const data = index();
    if (!data) return;
    const wanted = new Set(visible().map((icon) => icon.route));
    for (const route of wanted) {
      if ($untrack(loaded).has(route)) continue;
      loaded.set(new Set([...$untrack(loaded), route]));
      loadRoute(data, route).then((byTag) => {
        register(...Object.entries(byTag).map(([tag, svg]) => ({ tag, svg })));
        svgs.set({ ...$untrack(svgs), ...byTag });
      });
    }
  });

  const search = (value: string) => {
    limit.set(PAGE);
    setParams({ q: value || null }, { replace: true });
  };
  const pickSet = (value: string) => {
    limit.set(PAGE);
    setParams({ set: value && value !== "all" ? value : null });
  };

  const setName = $memo(
    () => index()?.sets.find((s) => s.id === set())?.name ?? "All icons",
  );
  const info = $memo(() => {
    const icon = selected();
    const data = index();
    return icon && data ? data.sets.find((s) => s.id === icon.set) : undefined;
  });
  const code = $memo(() => {
    const icon = selected();
    return icon ? snippets(icon, svgs()[icon.tag] ?? "")[kind()] : "";
  });

  const copy = () => navigator.clipboard?.writeText(code());
  const download = () => {
    const icon = selected();
    const svg = icon && svgs()[icon.tag];
    if (!icon || !svg) return;
    const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `${icon.tag}.svg`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div class="fi-browser-page" data-theme="light" data-accent={accent()}>
      <SiteHeader />
      <div class="fi-browser fi-wrap">
        <aside class="fi-filters" aria-label="Filters">
          <Input
            type="search"
            aria-label="Search icons"
            placeholder="Search 69,653 icons"
            value={query()}
            onInput={(event: InputEvent) =>
              search((event.currentTarget as HTMLInputElement).value)
            }
            leading={<LuSearch size={18} aria-hidden="true" />}
          />
          <p class="fi-filter-title">SET</p>
          <ToggleGroup
            type="single"
            orientation="vertical"
            aria-label="Icon set"
            value={set() || "all"}
            onChange={pickSet}
          >
            <ToggleGroupItem value="all">All sets</ToggleGroupItem>
            <For each={index()?.sets ?? []}>
              {(s) => <ToggleGroupItem value={s.id}>{s.name}</ToggleGroupItem>}
            </For>
          </ToggleGroup>
          <p class="fi-filter-title">PREVIEW</p>
          <ToggleGroup
            type="single"
            aria-label="Preview size"
            value={size()}
            onChange={(value: string) => value && size.set(value)}
          >
            <For each={SIZES}>
              {(value) => (
                <ToggleGroupItem value={value}>{value}</ToggleGroupItem>
              )}
            </For>
          </ToggleGroup>
        </aside>

        <main class="fi-results">
          <div class="fi-results-head">
            <h1>{setName()}</h1>
            <span>
              {index()
                ? `${results().length.toLocaleString("en-US")} icons`
                : "Loading icons"}
            </span>
          </div>
          <div class="fi-results-scroll">
            <div class="fi-grid">
              <For each={visible()} by={(icon) => icon.tag}>
                {(icon) => (
                  <Button
                    variant="outline"
                    class="fi-grid-cell"
                    aria-label={icon().name}
                    aria-pressed={selected()?.tag === icon().tag}
                    onPress={() => selected.set(icon())}
                  >
                    <flx-icon name={icon().tag} size={size()} />
                    <span>{icon().tag}</span>
                  </Button>
                )}
              </For>
            </div>
            <Show when={index() && results().length === 0}>
              <p class="fi-empty">
                No icon matches “{query()}”. Try another word, or another set.
              </p>
            </Show>
            <Show when={results().length > limit()}>
              <div style="display:flex;justify-content:center;margin-top:24px">
                <Button
                  variant="outline"
                  onPress={() => limit.set(limit() + PAGE)}
                >
                  Show more
                </Button>
              </div>
            </Show>
          </div>
        </main>

        <aside class="fi-detail" aria-label="Selected icon" data-open={selected() ? '' : undefined}>
          <Show
            when={selected()}
            fallback={
              <p class="fi-empty">Pick an icon to see how to use it.</p>
            }
          >
            {(icon) => (
              <>
                <div class="fi-detail-preview">
                  <flx-icon name={icon.tag} size="96" />
                  <div class="fi-detail-sizes">
                    <flx-icon name={icon.tag} size="32" />
                    <flx-icon name={icon.tag} size="20" />
                  </div>
                </div>
                <div class="fi-detail-head">
                  <h2>{icon.name}</h2>
                  <Button variant="ghost" size="sm" class="fi-detail-close" aria-label="Close" onPress={() => selected.set(null)}>×</Button>
                </div>
                <p class="fi-detail-meta">
                  {info()?.name} · {info()?.license}
                </p>
                <ToggleGroup
                  type="single"
                  aria-label="Copy as"
                  value={kind()}
                  onChange={(value: string) =>
                    value && kind.set(value as SnippetKind)
                  }
                >
                  <For each={SNIPPET_KINDS}>
                    {(value) => (
                      <ToggleGroupItem value={value}>{value}</ToggleGroupItem>
                    )}
                  </For>
                </ToggleGroup>
                <pre class="fi-code fi-detail-code">{code()}</pre>
                <div style="display:flex;gap:8px">
                  <Button onPress={copy}>Copy</Button>
                  <Button variant="outline" onPress={download}>
                    Download SVG
                  </Button>
                </div>
              </>
            )}
          </Show>
        </aside>
      </div>
    </div>
  );
}
