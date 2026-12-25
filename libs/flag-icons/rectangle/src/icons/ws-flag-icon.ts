import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siWsFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#ce1126" d="M0 0h640v480H0z" />
    <svg:path fill="#002b7f" d="M0 0h320v240H0z" />
    <svg:path
      fill="#fff"
      d="m160 166.6 20.6 63.4-54-39.2h66.7L139.4 230zM86.7 70l16.5 50.7L60 89.4h53.3l-43.1 31.3zM160 10l16.5 50.7-43.2-31.3h53.4l-43.2 31.3zm75 50 15.4 47.6L210 78.2h50l-40.4 29.3zm-38.3 61.6 10.3 31.7-27-19.6h33.3l-27 19.6z"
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
export class SiWsFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
