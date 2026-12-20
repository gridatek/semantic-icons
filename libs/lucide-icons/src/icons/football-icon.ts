import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siFootballIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path d="m12 7.055-4.703 3.417-2.905-.944" />
    <svg:path d="m15.651 21.312 1.051-2.84-1.795-2.471 1.797-5.53L12 7.056V4" />
    <svg:path d="m16.702 18.472 3.026-.122" />
    <svg:path d="m16.704 10.472 2.905-.944.819-2.915" />
    <svg:path d="m19.609 9.528 2.376 1.877" />
    <svg:path d="m3.573 6.612.819 2.916-2.376 1.877" />
    <svg:path d="M7.297 10.472 9.094 16h5.813" />
    <svg:path d="m8.35 21.312-1.052-2.84-3.026-.122" />
    <svg:path d="m9.094 16-1.796 2.472" />
    <svg:path d="M9.48 2.32 12 4l2.52-1.68" />
    <svg:circle cx="12" cy="12" r="10" />
  `,
  host: {
    '[attr.aria-hidden]': 'ariaHidden()',
    '[attr.xmlns]': 'xmlns',
    '[attr.width]': 'width()',
    '[attr.height]': 'height()',
    '[attr.viewBox]': 'viewBox()',
    '[attr.fill]': 'fill()',
    '[attr.stroke]': 'stroke()',
    '[attr.stroke-width]': 'strokeWidth()',
    '[attr.stroke-linecap]': 'strokeLinecap()',
    '[attr.stroke-linejoin]': 'strokeLinejoin()',
    'data-slot': 'icon',
  },
  styles: ``,
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiFootballIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('none');

  readonly stroke = input<string>('currentColor');

  readonly strokeWidth = input<string | number>('2', {
    alias: 'stroke-width',
  });

  readonly strokeLinecap = input<string>('round', {
    alias: 'stroke-linecap',
  });

  readonly strokeLinejoin = input<string>('round', {
    alias: 'stroke-linejoin',
  });
}
