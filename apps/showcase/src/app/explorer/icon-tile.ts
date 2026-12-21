import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  resource,
} from '@angular/core';

import { SiHeartIcon } from '@semantic-icons/lucide-icons';

import { Appearance, Catalog, Icon, libraries } from '../catalog/catalog';
import { contrastSurface, fixedPalette, preview } from '../catalog/format';
import { Preferences } from '../preferences';

@Component({
  selector: 'app-icon-tile',
  imports: [SiHeartIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let item = icon();
    <button
      class="tile"
      #tile
      [attr.aria-label]="item.label + ' · ' + description()"
      [title]="item.label + ' · ' + description()"
      (click)="tile.focus({ preventScroll: true }); open.emit(item)"
    >
      @if (art.error()) {
        <span class="unavailable">Unavailable</span>
      } @else if (image()) {
        <img
          [src]="image()"
          [style.background-color]="surface()"
          [width]="styleOptions().size"
          [height]="styleOptions().size"
          alt=""
        />
      } @else {
        <span class="loading-art"></span>
      }
      <span class="tile-name">{{ item.label }}</span>
      @if (showSource()) {
        <span class="tile-source">{{ description() }}</span>
      }
    </button>
    <button
      class="save"
      [class.chosen]="saved()"
      [attr.aria-pressed]="saved()"
      [attr.aria-label]="
        (saved() ? 'Remove from favorites: ' : 'Add to favorites: ') +
        item.label
      "
      (click)="prefs.toggle(item.id)"
    >
      <svg siHeartIcon></svg>
    </button>
  `,
})
export class IconTile {
  readonly icon = input.required<Icon>();
  readonly styleOptions = input.required<Appearance>();
  readonly showSource = input(false);
  readonly open = output<Icon>();
  protected readonly prefs = inject(Preferences);
  private readonly catalog = inject(Catalog);
  protected readonly art = resource({
    params: () => this.icon(),
    loader: ({ params }) => this.catalog.artwork(params),
  });
  protected readonly saved = computed(() =>
    this.prefs.favorites().has(this.icon().id),
  );
  protected readonly description = computed(() =>
    [libraries[this.icon().entry.lib], this.icon().entry.variant]
      .filter(Boolean)
      .join(' · '),
  );
  private readonly appearance = computed(() =>
    fixedPalette(this.icon())
      ? { ...this.styleOptions(), color: '' }
      : this.styleOptions(),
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
  protected readonly image = computed(() =>
    this.art.hasValue()
      ? preview(this.art.value(), this.appearance(), this.prefs.dark())
      : '',
  );
}
