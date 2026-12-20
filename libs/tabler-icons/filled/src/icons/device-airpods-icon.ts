import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siDeviceAirpodsIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M6 3a4.999 4.999 0 0 1 4.999 4.75l.001 .25v10.5a2.5 2.5 0 0 1 -5 0v-5.5a5 5 0 0 1 -4.999 -4.75l-.001 -.25a5 5 0 0 1 5 -5zm7.001 4.75a4.999 4.999 0 0 1 4.999 -4.75a5 5 0 0 1 5 5l-.001 .25a5 5 0 0 1 -4.999 4.75v5.5a2.5 2.5 0 0 1 -5 0v-10.5l.001 -.25z"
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
export class SiDeviceAirpodsIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
