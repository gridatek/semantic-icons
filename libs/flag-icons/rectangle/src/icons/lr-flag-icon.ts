import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siLrFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#bf0a30" d="M0 0h640v480H0z" />
    <svg:path
      fill="#fff"
      d="M0 43.6h640v43.7H0zM0 131h640v43.6H0zm0 87.2h640v43.6H0zm0 87.3h640V349H0zm0 87.2h640v43.7H0z"
    />
    <svg:path fill="#00205b" d="M0 0h218.2v218.2H0z" />
    <svg:path fill="#fff" d="M109 43.6 147.7 162 46.8 89h124.5L70.6 162z" />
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
export class SiLrFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
