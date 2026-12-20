import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siDeviceSdCardIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M7 22a3 3 0 0 1 -3 -3v-10.172a3 3 0 0 1 .879 -2.121l3.828 -3.828a3 3 0 0 1 2.121 -.879h6.172a3 3 0 0 1 3 3v14a3 3 0 0 1 -3 3h-10zm7 -16a1 1 0 0 0 -2 0v2a1 1 0 0 0 2 0v-2zm3 0a1 1 0 0 0 -2 0v2a1 1 0 0 0 2 0v-2zm-6 1a1 1 0 0 0 -2 0v1a1 1 0 0 0 2 0v-1z"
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
export class SiDeviceSdCardIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
