import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siHexagonalPyramidIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M2.475 14.87l7.846 -12.953a1.996 1.996 0 0 1 .485 -.521l.16 .604l-5.151 19.468a2.994 2.994 0 0 1 -.411 -.343l-2.527 -2.523a2.988 2.988 0 0 1 -.402 -3.732zm13.782 7.13h-8.514l4.257 -16.09l4.257 16.09zm-3.223 -20l.16 -.604a1.996 1.996 0 0 1 .485 .521l7.846 12.953a2.988 2.988 0 0 1 -.402 3.732l-2.527 2.523a2.994 2.994 0 0 1 -.411 .343l-5.151 -19.468z"
    />
  `,
  host: {
    role: 'img',
    '[attr.aria-hidden]': 'ariaHidden()',
    '[attr.xmlns]': 'xmlns',
    '[attr.width]': 'width()',
    '[attr.height]': 'height()',
    '[attr.viewBox]': 'viewBox()',
    '[attr.fill]': 'fill()',
  },
  styles: ``,
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiHexagonalPyramidIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
