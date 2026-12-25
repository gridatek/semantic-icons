import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siAgFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#fff" d="M0 0h640v480H0z" />
    <svg:path fill="#000001" d="M0 0h640v240H0z" />
    <svg:path
      fill="#fcd116"
      d="m163.5 187.8 79.7-15.2-67.8-44.7 79.5 16.4-45.6-67.2 67.2 45.7-16.4-79.6 44.6 67.9L320 31.3l15.3 79.8 44.6-67.9-16.4 79.6L430.7 77 385 144.3l79.5-16.4-67.8 44.7 79.7 15.2z"
    />
    <svg:path fill="#0072c6" d="M0 187.8h640v104.4H0z" />
    <svg:path fill="#ce1126" d="M0 0v480h640V0L320 480z" />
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
export class SiAgFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
