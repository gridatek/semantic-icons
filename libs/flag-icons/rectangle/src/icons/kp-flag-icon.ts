import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siKpFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#034da2" d="M0 0h640v480H0z" />
    <svg:path fill="#fff" d="M0 80h640v320H0z" />
    <svg:path fill="#ec1d25" d="M0 93.3h640v293.3H0z" />
    <svg:circle cx="213.3" cy="240" r="106.7" fill="#fff" />
    <svg:path
      fill="#ec1d25"
      d="m213.3 136.6 23.2 71.5h75.2l-60.8 44.1 23.2 71.4-60.8-44.1-60.7 44.1 23.2-71.4-60.8-44.1h75.1z"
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
export class SiKpFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
