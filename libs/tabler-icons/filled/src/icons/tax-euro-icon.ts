import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siTaxEuroIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M15.513 22h-7.026a5 5 0 0 1 -4.76 -6.53l1.706 -5.306a6.001 6.001 0 0 1 3.814 -3.856c-.475 -.735 -.889 -1.753 -1.217 -3.065a1 1 0 0 1 .97 -1.243h6a1 1 0 0 1 .97 1.243c-.328 1.312 -.742 2.33 -1.217 3.065a6.001 6.001 0 0 1 3.814 3.856l1.706 5.306a5 5 0 0 1 -4.76 6.53zm-6.513 -7h.126a3.997 3.997 0 0 0 5.208 2.771a1 1 0 0 0 -.668 -1.886a2 2 0 0 1 -2.275 -.695a2.008 2.008 0 0 1 -.124 -.19h.733a1 1 0 0 0 0 -2h-.733a2.008 2.008 0 0 1 .124 -.19a2 2 0 0 1 2.275 -.695a1 1 0 0 0 .668 -1.886a4 4 0 0 0 -5.208 2.771h-.126a1 1 0 0 0 0 2z"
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
export class SiTaxEuroIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
