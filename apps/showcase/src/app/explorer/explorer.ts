import { DecimalPipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';

import {
  ScButton,
  ScInput,
  ScKbd,
  ScNativeSelect,
  ScSlider,
} from '@semantic-components/ui';
import {
  SiChevronDownIcon,
  SiChevronLeftIcon,
  SiChevronRightIcon,
  SiHeartIcon,
  SiLayersIcon,
  SiLayoutGridIcon,
  SiListIcon,
  SiRotateCcwIcon,
  SiSearchIcon,
  SiXIcon,
} from '@semantic-icons/lucide-icons';

import { Catalog, Icon, libraries, searchIcons } from '../catalog/catalog';
import { Preferences } from '../preferences';
import { IconDetails } from './icon-details';
import { IconTile } from './icon-tile';

const pageSize = 60;
@Component({
  selector: 'app-explorer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    DecimalPipe,
    ScButton,
    ScInput,
    ScKbd,
    ScNativeSelect,
    ScSlider,
    SiSearchIcon,
    SiXIcon,
    SiLayoutGridIcon,
    SiListIcon,
    SiChevronLeftIcon,
    SiChevronRightIcon,
    SiHeartIcon,
    SiLayersIcon,
    SiRotateCcwIcon,
    SiChevronDownIcon,
    IconTile,
    IconDetails,
  ],
  templateUrl: './explorer.html',
  host: { '(document:keydown)': 'shortcut($event)' },
})
export class Explorer {
  protected readonly prefs = inject(Preferences);
  protected readonly catalog = inject(Catalog);
  protected readonly libraries = libraries;
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly params = toSignal(this.route.queryParamMap, {
    requireSync: true,
  });
  private readonly search =
    viewChild.required<ElementRef<HTMLInputElement>>('search');
  private readonly results = viewChild<ElementRef<HTMLElement>>('results');
  protected readonly query = computed(() => this.params().get('q') ?? '');
  protected readonly lib = computed(() => {
    const value = this.params().get('lib') ?? '';
    return Object.keys(libraries).includes(value) ? value : '';
  });
  protected readonly favorites = computed(() => this.params().has('favorites'));
  protected readonly variants = computed(
    () =>
      this.catalog.data()?.entries.filter((e) => e.lib === this.lib()) ?? [],
  );
  protected readonly variant = computed(() =>
    this.variants().find(
      (v) => (v.variant || 'default') === this.params().get('variant'),
    ),
  );
  protected readonly selected = computed(() =>
    this.catalog.data()?.byId.get(this.params().get('icon') ?? ''),
  );
  protected readonly size = signal(24);
  protected readonly color = signal('');
  protected readonly appearance = computed(() => ({
    size: this.size(),
    color: this.color(),
  }));
  protected readonly previewStyle = computed(() => {
    const params = this.params();
    const size = Number(params.get('size'));
    const stroke = Number(params.get('stroke'));
    const color = params.get('color') ?? '';
    return {
      size:
        Number.isInteger(size) && size >= 16 && size <= 112
          ? size
          : this.size(),
      stroke: stroke >= 0.5 && stroke <= 4 ? stroke : undefined,
      color: /^[0-9a-f]{6}$/i.test(color) ? '#' + color : this.color(),
    };
  });
  protected readonly matches = computed(() => {
    const all = this.catalog.data()?.icons ?? [];
    const favorites = this.favorites(),
      lib = this.lib(),
      variant = this.variant();
    const allowed = all.filter(
      (icon) =>
        (!lib || icon.entry.lib === lib) &&
        (!variant || variant === icon.entry) &&
        (!favorites || this.prefs.favorites().has(icon.id)),
    );
    return searchIcons(allowed, this.query());
  });
  protected readonly pages = computed(() =>
    Math.max(1, Math.ceil(this.matches().length / pageSize)),
  );
  protected readonly page = computed(() =>
    Math.min(
      Math.max(1, parseInt(this.params().get('page') ?? '1', 10) || 1),
      this.pages(),
    ),
  );
  protected readonly visible = computed(() =>
    this.matches().slice((this.page() - 1) * pageSize, this.page() * pageSize),
  );
  protected readonly pageNumbers = computed(() => {
    const total = this.pages();
    const first = Math.max(1, Math.min(this.page() - 2, total - 4));
    return Array.from({ length: Math.min(5, total) }, (_, i) => first + i);
  });
  protected change(
    values: Record<string, string | number | null>,
    replaceUrl = false,
  ) {
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { page: null, ...values },
      queryParamsHandling: 'merge',
      replaceUrl,
    });
  }
  protected choose(lib: string) {
    this.change({ lib: lib || null, variant: null });
    const results = this.results()?.nativeElement;
    if (results && results.getBoundingClientRect().top < 0)
      results.scrollIntoView();
  }
  protected clear() {
    this.change({ lib: null, variant: null, q: null, favorites: null });
  }
  protected details(icon?: Icon) {
    this.change(
      {
        icon: icon?.id ?? null,
        size: null,
        stroke: null,
        color: null,
        page: this.page() === 1 ? null : this.page(),
      },
      !icon,
    );
  }
  protected go(page: number) {
    this.change({ page: page === 1 ? null : page });
    this.results()?.nativeElement.scrollIntoView({ block: 'start' });
    this.results()?.nativeElement.focus({ preventScroll: true });
  }
  protected shortcut(event: KeyboardEvent) {
    if (this.selected() || event.altKey || event.isComposing) return;
    const field = this.search().nativeElement;
    if (event.key === 'Escape' && event.target === field) {
      this.change({ q: null }, true);
      field.blur();
      return;
    }
    if (
      (event.key === '/' && !(event.target instanceof HTMLInputElement)) ||
      ((event.ctrlKey || event.metaKey) && event.key === 'k')
    ) {
      event.preventDefault();
      field.focus();
      field.select();
    }
  }
}
