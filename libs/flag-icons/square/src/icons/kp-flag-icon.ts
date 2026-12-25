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
    <svg:path fill="#034da2" d="M0 0h512v512H0z" />
    <svg:path fill="#fff" d="M0 85.3h512v341.4H0z" />
    <svg:path fill="#ec1d25" d="M0 109.5h512v293H0z" />
    <svg:circle cx="204.8" cy="256" r="113.8" fill="#fff" />
    <svg:path
      fill="#ec1d25"
      d="m204.8 145.8 64.8 199.4L100 221.9h209.6L140 345.2z"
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

  readonly viewBox = input<string>('0 0 512 512');
}
