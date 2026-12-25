import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siCmFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#007a5e" d="M0 0h640v480H0z" />
    <svg:path fill="#ce1126" d="M213.3 0H640v480H213.3z" />
    <svg:path
      fill="#fcd116"
      d="M426.7 0H640v480H426.7zM320 176.2l14.3 44.1h46.3l-37.4 27.2 14.3 44-37.5-27.1-37.5 27.2 14.3-44-37.4-27.3h46.3z"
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
export class SiCmFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
