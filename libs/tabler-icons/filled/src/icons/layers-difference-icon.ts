import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siLayersDifferenceIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M17 17v1a3 3 0 0 1 -3 3h-8a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3h1v-1a3 3 0 0 1 3 -3h8a3 3 0 0 1 3 3v8a3 3 0 0 1 -3 3h-1zm-7 -8a1 1 0 0 0 0 -2h-2a1 1 0 0 0 -1 1v2a1 1 0 0 0 2 0v-1h1zm-1 5a1 1 0 0 0 -2 0v2a1 1 0 0 0 1 1h2a1 1 0 0 0 0 -2h-1v-1zm5 -7a1 1 0 0 0 0 2h1v1a1 1 0 0 0 2 0v-2a1 1 0 0 0 -1 -1h-2zm3 7a1 1 0 0 0 -2 0v1h-1a1 1 0 0 0 0 2h2a1 1 0 0 0 1 -1v-2z"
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
export class SiLayersDifferenceIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
