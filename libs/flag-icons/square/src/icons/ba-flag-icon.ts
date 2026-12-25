import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siBaFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#009" d="M0 0h512v512H0z" />
    <svg:path fill="#fc0" d="M87 0h425v425z" />
    <svg:path
      fill="#fff"
      d="m-5.1-54.4 28.6 88-74.9-54.4h92.5l-74.8 54.4zm64 64 28.6 88-74.9-54.4h92.5L30.3 97.6zm64 64 28.6 88-74.9-54.4h92.5l-74.8 54.4zm64 64 28.6 88-74.9-54.4h92.5l-74.8 54.4zm64 64 28.6 88-74.9-54.4h92.5l-74.8 54.4zm64 64 28.6 88-74.9-54.4h92.5l-74.8 54.4zm64 64 28.6 88-74.9-54.4h92.5l-74.8 54.4zm64 64 28.6 88-74.9-54.4h92.5l-74.8 54.4zm64 64 28.6 88-74.9-54.4h92.5l-74.8 54.4z"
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
export class SiBaFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 512 512');
}
