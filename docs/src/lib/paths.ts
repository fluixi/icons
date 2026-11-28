/** Every address the site links to, built in one place. */
export const paths = {
  home: () => '/',
  icons: (query?: string) => (query ? `/icons?q=${encodeURIComponent(query)}` : '/icons'),
  guides: () => '/guides',
  sets: () => '/sets',
  setIcons: (id: string) => `/icons?set=${encodeURIComponent(id)}`,
  set: (id: string) => `/sets/${id}`,
  github: 'https://github.com/fluixi/icons',
  fluixi: 'https://fluixi.com',
  docs: 'https://docs.fluixi.com',
} as const;
