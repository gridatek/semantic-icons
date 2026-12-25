import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siGwFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#009e49" d="M0 0h640v480H0z" />
    <svg:path fill="#fcd116" d="M0 0h640v240H0z" />
    <svg:path fill="#ce1126" d="M0 0h213.3v480H0z" />
    <svg:path
      fill="#000001"
      d="m106.7 160 47 144.7-123.1-89.4h152.2L59.6 304.7z"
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
export class SiGwFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
