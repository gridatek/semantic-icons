import { Injectable, computed, resource } from '@angular/core';

export const libraries: Record<string, string> = {
  'lucide-icons': 'Lucide',
  'tabler-icons': 'Tabler Icons',
  heroicons: 'Heroicons',
  'bootstrap-icons': 'Bootstrap Icons',
  'feather-icons': 'Feather',
  'flowbite-icons': 'Flowbite',
  fontawesome: 'Font Awesome',
  ionicons: 'Ionicons',
  lineicons: 'Lineicons',
  'lucide-lab-icons': 'Lucide Lab',
  'material-design-icons': 'Material Design',
  remixicon: 'Remix Icon',
  'simple-icons': 'Simple Icons',
  'circle-flags': 'Circle Flags',
  'flag-icons': 'Flag Icons',
};

export interface Entry {
  lib: string;
  variant: string;
  version: string;
  names: string[];
  chunks: string[];
}
export interface Icon {
  id: string;
  name: string;
  label: string;
  entry: Entry;
  path: string;
  chunk: string;
  position: number;
  keywords: string;
}
export interface Artwork {
  attributes: Record<string, string>;
  body: string;
}
export interface Appearance {
  size: number;
  color: string;
  stroke?: number;
}
interface Manifest {
  entries: Entry[];
  chunkSize: number;
}

export function normalize(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]/g, '');
}
function indexCatalog({ entries, chunkSize }: Manifest) {
  const order = Object.keys(libraries);
  entries.sort((a, b) => order.indexOf(a.lib) - order.indexOf(b.lib));
  const regions = new Intl.DisplayNames('en', { type: 'region' });
  const languages = new Intl.DisplayNames('en', { type: 'language' });
  const icons = entries.flatMap((entry) => {
    const path = [entry.lib, entry.variant].filter(Boolean).join('/');
    return entry.names.map((name, i): Icon => {
      let label = name
        .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
        .replace(/([A-Z])([A-Z][a-z])/g, '$1-$2')
        .toLowerCase();
      let extra = '';
      if (entry.lib === 'simple-icons') label = name;
      if (/^[A-Z][a-z]Flag$/.test(name)) {
        const code = name.slice(0, 2);
        extra =
          (entry.variant === 'language'
            ? languages.of(code.toLowerCase())
            : regions.of(code.toUpperCase())) ?? '';
      }
      return {
        entry,
        path,
        name,
        label,
        id: path + '/' + name,
        chunk: entry.chunks[Math.floor(i / chunkSize)],
        position: i % chunkSize,
        keywords: normalize(name + ' ' + extra),
      };
    });
  });
  return {
    entries,
    icons,
    byId: new Map(icons.map((icon) => [icon.id, icon])),
    collections: order.map((lib) => ({
      lib,
      label: libraries[lib],
      count: entries
        .filter((e) => e.lib === lib)
        .reduce((n, e) => n + e.names.length, 0),
    })),
  };
}

export function searchIcons(icons: Icon[], text: string) {
  const query = normalize(text.trim().replace(/^si(.+)icon$/i, '$1'));
  if (!query) return icons;
  const matches: Icon[] = [],
    exact: Icon[] = [],
    prefix: Icon[] = [];
  for (const icon of icons) {
    const at = icon.keywords.indexOf(query);
    if (at === 0 && icon.name.length === query.length) exact.push(icon);
    else if (at === 0) prefix.push(icon);
    else if (at > 0) matches.push(icon);
  }
  return [...exact, ...prefix, ...matches];
}

async function load<T>(file: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch('catalog/' + file + '.json', { signal });
  if (!response.ok) throw new Error('Could not load ' + file);
  return response.json();
}

@Injectable({ providedIn: 'root' })
export class Catalog {
  readonly index = resource({
    loader: async ({ abortSignal }) =>
      indexCatalog(await load<Manifest>('index', abortSignal)),
  });
  readonly data = computed(() =>
    this.index.hasValue() ? this.index.value() : undefined,
  );
  private readonly cache = new Map<string, Promise<Artwork[]>>();
  async artwork(icon: Icon) {
    let pending = this.cache.get(icon.chunk);
    if (!pending) {
      pending = load<Artwork[]>(icon.chunk);
      this.cache.set(icon.chunk, pending);
      const oldest = this.cache.keys().next().value;
      if (this.cache.size > 64 && oldest) this.cache.delete(oldest);
      pending.catch(() => this.cache.delete(icon.chunk));
    }
    const art = (await pending)[icon.position];
    if (!art) throw new Error('Missing artwork');
    return art;
  }
}
