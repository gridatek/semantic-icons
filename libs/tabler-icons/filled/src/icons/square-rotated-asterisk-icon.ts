import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siSquareRotatedAsteriskIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M14.153 1.893l7.955 7.954a3.045 3.045 0 0 1 0 4.306l-7.955 7.955a3.045 3.045 0 0 1 -4.306 0l-7.955 -7.955a3.045 3.045 0 0 1 0 -4.306l7.955 -7.955a3.045 3.045 0 0 1 4.306 .001zm-1.153 13.607v-1.631l1.445 .963a1 1 0 0 0 1.11 -1.664l-1.752 -1.168l1.752 -1.168a1 1 0 0 0 -1.11 -1.664l-1.445 .963v-1.631a1 1 0 0 0 -2 0v1.631l-1.445 -.963a1 1 0 0 0 -1.11 1.664l1.752 1.168l-1.752 1.168a1 1 0 0 0 1.11 1.664l1.445 -.963v1.631a1 1 0 0 0 2 0z"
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
export class SiSquareRotatedAsteriskIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
