import {
  DOCUMENT,
  Injectable,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';

function saved<T>(key: string, fallback: T) {
  try {
    return (
      JSON.parse(localStorage.getItem('semantic-icons:' + key) ?? 'null') ??
      fallback
    );
  } catch {
    return fallback;
  }
}
function persist(key: string, value: unknown) {
  try {
    localStorage.setItem('semantic-icons:' + key, JSON.stringify(value));
  } catch {
    /* Storage can be disabled. Keep in-memory preferences. */
  }
}

@Injectable({ providedIn: 'root' })
export class Preferences {
  private readonly document = inject(DOCUMENT);
  readonly dark = signal<boolean>(
    saved('dark', matchMedia('(prefers-color-scheme: dark)').matches),
  );
  readonly list = signal<boolean>(saved('list', false));
  readonly favorites = signal(new Set<string>(saved('favorites', [])));
  readonly count = computed(() => this.favorites().size);
  constructor() {
    effect(() => {
      this.document.documentElement.classList.toggle('dark', this.dark());
      persist('dark', this.dark());
    });
    effect(() => persist('favorites', [...this.favorites()]));
    effect(() => persist('list', this.list()));
  }
  toggle(id: string) {
    const next = new Set(this.favorites());
    if (!next.delete(id)) next.add(id);
    this.favorites.set(next);
  }
}
