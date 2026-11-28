import { Dynamic } from '@fluixi/core';
import { SETS } from './home/icons.js';
import { paths } from './lib/paths.js';

/** One tile per set, linking to its page. */
export function SetTiles() {
  return (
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
  );
}
