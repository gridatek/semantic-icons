import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siStFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#12ad2b" d="M0 0h640v480H0z" />
    <svg:path fill="#ffce00" d="M0 137.1h640V343H0z" />
    <svg:path fill="#d21034" d="m0 0 240 240L0 480z" />
    <svg:path
      fill="#000001"
      d="m351.6 178 40.3 124-105.5-76.6h130.4L311.3 302zm176.8 0 40.3 124-105.5-76.6h130.4L488.1 302z"
    />
  `,
  host: {
    '[attr.aria-hidden]': 'ariaHidden()',
    '[attr.xmlns]': 'xmlns',
    '[attr.viewBox]': 'viewBox()',
  },
  styles: ``,
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiStFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
