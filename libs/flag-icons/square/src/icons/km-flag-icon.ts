import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siKmFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#ffd100" d="M0 0h512v512H0z" />
    <svg:path fill="#fff" d="M0 128h512v384H0z" />
    <svg:path fill="#ef3340" d="M0 256h512v256H0z" />
    <svg:path fill="#003da5" d="M0 384h512v128H0z" />
    <svg:path fill="#009639" d="m0 0 426.7 256L0 512z" />
    <svg:path
      fill="#fff"
      d="M178 139.5a117.3 117.3 0 0 0 0 233 120.9 120.9 0 1 1 0-233"
    />
    <svg:path
      fill="#fff"
      d="m178 152.9 14.7 45-38.3-27.8h47.3l-38.3 27.8zm0 53.3 14.7 45-38.3-27.8h47.3l-38.3 27.8zm0 53.4 14.7 45-38.3-27.9h47.3l-38.3 27.9zm0 53.3 14.7 45-38.3-27.8h47.3l-38.3 27.8z"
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
export class SiKmFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 512 512');
}
