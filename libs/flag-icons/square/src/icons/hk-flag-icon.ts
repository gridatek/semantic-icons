import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siHkFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#ec1b2e" d="M0 0h512v512H0" />
    <svg:g transform="translate(-13.2 -25.1)scale(1.08342)">
      <svg:path
        id="hk-a"
        fill="#fff"
        d="M282.3 119.2C203 114 166.6 218 241.6 256.4 215.6 234 221 201 231.5 184l1.9 1c-13.8 23.6-11.2 52.8 11 71-12.6-12.2-9.4-39 12.2-48.8s23.6-39.3 16.4-49.1q-14.7-25.6 9.3-39zM243.9 180l-4.7 7.4-1.8-8.6-8.6-2.3 7.8-4.3-.6-9 6.5 6.2 8.3-3.3-3.7 8 5.6 6.9z"
      />
      <svg:use xlink:href="#hk-a" transform="rotate(72 248.5 259.5)" />
      <svg:use xlink:href="#hk-a" transform="rotate(144 248.5 259.5)" />
      <svg:use xlink:href="#hk-a" transform="rotate(216 248.5 259.5)" />
      <svg:use xlink:href="#hk-a" transform="rotate(-72 248.5 259.5)" />
    </svg:g>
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
export class SiHkFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 512 512');
}
