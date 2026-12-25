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
    <svg:path fill="#bf0a30" d="M0 0h512v512H0z" />
    <svg:path
      fill="#fff"
      d="M0 46.6h512V93H0zm0 93h512v46.6H0zm0 93.1h512v46.6H0zm0 93.1h512v46.6H0zM0 419h512v46.4H0z"
    />
    <svg:path fill="#00205b" d="M0 0h232.7v232.7H0z" />
    <svg:path fill="#fff" d="m116.4 46.6 41 126.3L50 94.8h132.8l-107.5 78z" />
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

  readonly viewBox = input<string>('0 0 512 512');
}
