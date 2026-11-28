import { seo } from '@fluixi/start/head';
import { useAppearance } from '@fluixi-ui/theme';
import { SiteHeader } from '../../site-header.js';
import { SetTiles } from '../../set-tiles.js';

export default function SetsPage() {
  seo({ title: 'Sets · Fluixi Icons', description: 'The fourteen open-source icon sets in Fluixi Icons, with their licences.' });
  const appearance = useAppearance();
  return (
    <div data-theme="light" data-accent={appearance.accent.value()}>
      <SiteHeader />
      <section class="fi-wrap" style="padding-block:64px 104px">
        <p class="fi-eyebrow">FOURTEEN SETS</p>
        <h1 class="fi-h2">Open source, licensed per set.</h1>
        <p class="fi-lead">
          Each set keeps its own licence, written into a comment inside every SVG. Most are MIT; check Font Awesome's
          CC BY 4.0 attribution and Simple Icons' brand trademarks before you ship them.
        </p>
        <SetTiles />
      </section>
    </div>
  );
}
