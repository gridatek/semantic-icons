import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siMvFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#d21034" d="M0 0h512v512H0z" />
    <svg:path fill="#007e3a" d="M128 128h256v256H128z" />
    <svg:path
      fill="#fff"
      d="M304 172.2a85.3 85.3 0 1 0 0 167.6 85.3 85.3 0 0 1 0-167.6"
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
export class SiMvFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 512 512');
}
