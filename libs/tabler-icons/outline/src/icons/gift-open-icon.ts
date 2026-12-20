import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siGiftOpenIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path d="M5 17v3a1 1 0 0 0 1 1h12.003a.997 .997 0 0 0 .997 -1v-7" />
    <svg:path d="M12 15v6" />
    <svg:path
      d="M3.572 9.9l10.336 -3.763a1 1 0 0 1 1.282 .598l.684 1.879a1 1 0 0 1 -.598 1.282l-10.336 3.762a1 1 0 0 1 -1.282 -.598l-.684 -1.88a1 1 0 0 1 .598 -1.28"
    />
    <svg:path
      d="M5.92 9.044a1.75 1.75 0 0 1 -1.196 -3.289c.628 -.177 1.34 -.058 2.053 .343s1.393 1.068 1.963 1.92c-.112 -1.018 -.018 -1.967 .27 -2.732c.287 -.765 .757 -1.315 1.352 -1.583a1.75 1.75 0 0 1 1.197 3.289"
    />
    <svg:path d="M17 3v1" />
    <svg:path d="M19 6l1 -1" />
    <svg:path d="M20 9h1" />
  `,
  host: {
    role: 'img',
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
  },
  styles: ``,
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiGiftOpenIcon {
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
