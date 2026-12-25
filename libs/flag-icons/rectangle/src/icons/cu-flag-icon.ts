import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siCuFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#002a8f" d="M0 0h640v480H0z" />
    <svg:path fill="#fff" d="M0 96h640v384H0z" />
    <svg:path fill="#002a8f" d="M0 192h640v288H0z" />
    <svg:path fill="#fff" d="M0 288h640v192H0z" />
    <svg:path fill="#002a8f" d="M0 384h640v96H0z" />
    <svg:path fill="#cb1515" d="m0 0 415.7 240L0 480z" />
    <svg:path
      fill="#fff"
      d="m138.6 160 47 144.7-123.1-89.4h152.2L91.5 304.7z"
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
export class SiCuFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
