import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siSbFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#0051ba" d="M0 0h640L0 480z" />
    <svg:path fill="#215b33" d="M640 0v480H0z" />
    <svg:path fill="#fc0" d="M0 480v-27L604 0h36v27L36 480z" />
    <svg:path
      fill="#fff"
      d="m144.7 89 24.3 74.7-63.5-46.1H184l-63.5 46.1zM63.3 19.2l24.2 74.7L24 47.7h78.5L39 94zm162.9 0 24.3 74.7L187 47.7h78.5L202 94zM63.3 158.9l24.2 74.7L24 187.4h78.5L39 233.6zm162.9 0 24.3 74.7-63.5-46.2h78.5L202 233.6z"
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
export class SiSbFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
