import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siFreezeColumnIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M2 5a3 3 0 0 1 3 -3h3v1.586l-6 6v-4.586zm8 -3h9a3 3 0 0 1 3 3v14a3 3 0 0 1 -3 3h-9v-20zm-2 20h-3a2.996 2.996 0 0 1 -1.293 -.292l4.293 -4.294v4.586zm0 -7.414l-5.708 5.707a2.996 2.996 0 0 1 -.292 -1.293v-1.086l6 -6v2.672zm0 -5.5l-6 6v-2.672l6 -6v2.672z"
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
export class SiFreezeColumnIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
