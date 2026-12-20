import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siCnFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:defs>
      <svg:path id="cn-a" fill="#ff0" d="M-.6.8 0-1 .6.8-1-.3h2z" />
    </svg:defs>
    <svg:path fill="#ee1c25" d="M0 0h640v480H0z" />
    <svg:use
      xlink:href="#cn-a"
      width="30"
      height="20"
      transform="matrix(71.9991 0 0 72 120 120)"
    />
    <svg:use
      xlink:href="#cn-a"
      width="30"
      height="20"
      transform="rotate(239 133.7 -44)scale(23.99992 23.99978)"
    />
    <svg:use
      xlink:href="#cn-a"
      width="30"
      height="20"
      transform="rotate(-98.1 185.6 -77)scale(24 23.9997)"
    />
    <svg:use
      xlink:href="#cn-a"
      width="30"
      height="20"
      transform="rotate(-74 255.4 -107)scale(23.99998 23.99972)"
    />
    <svg:use
      xlink:href="#cn-a"
      width="30"
      height="20"
      transform="rotate(-51.3 344.8 -141.8)scale(23.99989 23.99982)"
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
export class SiCnFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
