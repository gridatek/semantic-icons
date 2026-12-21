import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
  resource,
  signal,
} from '@angular/core';

import {
  ScButton,
  ScDialog,
  ScDialogClose,
  ScDialogDescription,
  ScDialogPortal,
  ScDialogProvider,
  ScDialogTitle,
  ScSlider,
} from '@semantic-components/ui';
import {
  SiDownloadIcon,
  SiHeartIcon,
  SiRotateCcwIcon,
  SiXIcon,
} from '@semantic-icons/lucide-icons';

import { Appearance, Catalog, Icon, libraries } from '../catalog/catalog';
import {
  contrastSurface,
  fixedPalette,
  markup,
  preview,
  snippet,
  svg,
} from '../catalog/format';
import { CopyButton } from '../copy-button';
import { Preferences } from '../preferences';

@Component({
  selector: 'app-icon-details',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ScButton,
    ScDialog,
    ScDialogClose,
    ScDialogDescription,
    ScDialogPortal,
    ScDialogProvider,
    ScDialogTitle,
    ScSlider,
    SiXIcon,
    SiHeartIcon,
    SiDownloadIcon,
    SiRotateCcwIcon,
    CopyButton,
  ],
  templateUrl: './icon-details.html',
})
export class IconDetails {
  readonly icon = input.required<Icon>();
  readonly initial = input.required<Appearance>();
  readonly closed = output<void>();
  protected readonly prefs = inject(Preferences);
  private readonly catalog = inject(Catalog);
  protected readonly libraries = libraries;
  protected readonly tabs = ['Angular', 'Template', 'SVG'] as const;
  protected readonly tab = signal<(typeof this.tabs)[number]>('Angular');
  protected readonly art = resource({
    params: () => this.icon(),
    loader: ({ params }) => this.catalog.artwork(params),
  });
  protected readonly saved = computed(() =>
    this.prefs.favorites().has(this.icon().id),
  );
  protected readonly size = linkedSignal(() => this.initial().size);
  protected readonly originalColors = computed(() => fixedPalette(this.icon()));
  protected readonly color = linkedSignal(() =>
    this.originalColors() ? '' : this.initial().color,
  );
  protected readonly surface = computed(() => {
    return this.art.hasValue()
      ? contrastSurface(
          this.icon(),
          this.art.value(),
          this.appearance(),
          this.prefs.dark(),
        )
      : '';
  });
  protected readonly stroke = linkedSignal(() => {
    if (!this.art.hasValue() || !this.art.value().attributes['stroke-width'])
      return 0;
    return (
      this.initial().stroke ??
      Number(this.art.value().attributes['stroke-width'])
    );
  });
  protected readonly swatch = computed(() => {
    const fill = this.art.value()?.attributes['fill'];
    return (
      this.color() ||
      (fill?.startsWith('#') ? fill : this.prefs.dark() ? '#edeaf6' : '#20202b')
    );
  });
  protected readonly appearance = computed(() => ({
    size: this.size(),
    color: this.color(),
    stroke: this.stroke(),
  }));
  protected readonly image = computed(() =>
    this.art.hasValue()
      ? preview(this.art.value(), this.appearance(), this.prefs.dark())
      : '',
  );
  protected readonly install = computed(
    () => 'npm install @semantic-icons/' + this.icon().entry.lib,
  );
  protected readonly url = computed(() => {
    const link = new URL(location.href);
    link.search = '';
    link.searchParams.set('icon', this.icon().id);
    link.searchParams.set('size', String(this.size()));
    if (this.color()) link.searchParams.set('color', this.color().slice(1));
    if (this.stroke()) link.searchParams.set('stroke', String(this.stroke()));
    return link.toString();
  });
  protected readonly code = computed(() => {
    if (!this.art.hasValue()) return '';
    const art = this.art.value();
    if (this.tab() === 'SVG') return svg(art, this.appearance());
    return (this.tab() === 'Template' ? markup : snippet)(
      this.icon(),
      art,
      this.appearance(),
    );
  });
  protected reset() {
    this.size.set(24);
    this.color.set('');
    this.stroke.set(Number(this.art.value()?.attributes['stroke-width']) || 0);
  }
  protected download() {
    if (!this.art.hasValue()) return;
    const anchor = document.createElement('a');
    anchor.href =
      'data:image/svg+xml;charset=utf-8,' +
      encodeURIComponent(svg(this.art.value(), this.appearance()));
    anchor.download = this.icon().label + '.svg';
    anchor.click();
  }
}
