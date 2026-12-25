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
    <svg:path fill="#009e49" d="M0 0h512v512H0z" />
    <svg:path fill="#fcd116" d="M0 0h512v256H0z" />
    <svg:path fill="#ce1126" d="M0 0h170.7v512H0z" />
    <svg:path
      fill="#000001"
      d="m85.3 175.3 47.5 146L8.5 231.1h153.6L38 321.3z"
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

  readonly viewBox = input<string>('0 0 512 512');
}
