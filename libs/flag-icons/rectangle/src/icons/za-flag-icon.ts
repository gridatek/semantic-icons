import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siZaFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#e1392d" d="M0 0h640v480H0z" />
    <svg:path fill="#000c8a" d="M0 240h640v240H0z" />
    <svg:path
      fill="#fff"
      d="M0 0h144.2l240 160H640v160H384.2l-240 160H0v-96.1L215.8 240 0 96.2z"
    />
    <svg:path fill="#ffb915" d="M0 28.8 316.7 240 0 451.2z" />
    <svg:path fill="#000001" d="M0 96.2 215.8 240 0 383.9z" />
    <svg:path
      fill="#007847"
      d="M0 0h86.5l288 192H640v96H374.5l-288 192H0v-57.7L273.5 240 0 57.7z"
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
export class SiZaFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
