import { AccentPicker } from '@fluixi-ui/appearance';
import { useAppearance } from '@fluixi-ui/theme';
import { OcMarkGithub } from '@fluixi-icons/jsx/octicons/16';
import { paths } from './lib/paths.js';

const ACCENT_NAMES = { violet: 'Violet', blue: 'Blue', rose: 'Rose', green: 'Green' };

export function SiteHeader() {
  const appearance = useAppearance();
  // The tokens pick the accent from the element that sets the scheme.
  return (
    <header class="fi-header" data-theme="dark" data-accent={appearance.accent.value()}>
      <nav aria-label="Main" class="fi-wrap" style="display:flex;align-items:center;gap:28px;flex-wrap:wrap;padding-block:16px">
        <Link href={paths.home()} class="fi-logo">
          <span class="fi-logo-mark" aria-hidden="true">f</span>
          Fluixi Icons
        </Link>
        <div style="display:flex;gap:22px;flex:1 1 auto;flex-wrap:wrap;font-size:15px">
          <Link href={paths.icons()}>Icons</Link>
          <Link href={paths.guides()}>Guides</Link>
          <Link href={paths.sets()}>Sets</Link>
        </div>
        <AccentPicker label="Accent colour" names={ACCENT_NAMES} />
        <a href={paths.github} style="display:inline-flex;align-items:center;gap:8px;font-size:15px">
          <OcMarkGithub size={18} aria-hidden="true" />
          GitHub
        </a>
      </nav>
    </header>
  );
}
