/** One icon as the browser lists it: its export name, its tag, and where it comes from. */
export interface IconEntry {
  name: string;
  tag: string;
  set: string;
  variant: string;
  route: number;
}

export interface IconIndex {
  sets: { id: string; name: string; license: string }[];
  routes: { route: string; set: string; variant: string; file: string }[];
  icons: IconEntry[];
}

/** The index written by scripts/icon-data.mjs: icons as [name, tag, route] rows. */
export async function loadIndex(): Promise<IconIndex> {
  const raw = await (await fetch('/data/icons.json')).json();
  const icons = raw.icons.map(([name, tag, route]: [string, string, number]) => ({
    name,
    tag,
    route,
    set: raw.routes[route].set,
    variant: raw.routes[route].variant,
  }));
  return { sets: raw.sets, routes: raw.routes, icons };
}

/** A route's SVGs by tag. */
export async function loadRoute(index: IconIndex, route: number): Promise<Record<string, string>> {
  return (await fetch(`/data/svg/${index.routes[route].file}`)).json();
}

/** The import path of an icon's route, as the packages publish it. */
export function routePath(index: IconIndex, icon: IconEntry): string {
  return index.routes[icon.route].route;
}
