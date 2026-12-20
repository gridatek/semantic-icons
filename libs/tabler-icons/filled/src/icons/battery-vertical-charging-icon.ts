import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siBatteryVerticalChargingIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M6 18v-11a3 3 0 0 1 3 -3h.085a1.5 1.5 0 0 1 1.415 -1h3a1.5 1.5 0 0 1 1.415 1h.085a3 3 0 0 1 3 3v11a3 3 0 0 1 -3 3h-6a3 3 0 0 1 -3 -3zm7.499 -9.445a1 1 0 0 0 -1.664 -1.11l-2.667 4a1 1 0 0 0 .832 1.555h2.131l-1.63 2.445a1 1 0 0 0 1.664 1.11l2.667 -4a1 1 0 0 0 -.832 -1.555h-2.131l1.63 -2.445z"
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
export class SiBatteryVerticalChargingIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
