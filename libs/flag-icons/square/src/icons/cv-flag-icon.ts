import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siCvFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#081873" d="M0 0h512v512H0z" />
    <svg:path fill="#fff" d="M0 256h512v256H0z" />
    <svg:path fill="#de3929" d="M0 298.7h512V512H0z" />
    <svg:path fill="#fff" d="M0 341.3h512V512H0z" />
    <svg:path fill="#081873" d="M0 384h512v128H0z" />
    <svg:path
      fill="#ffce08"
      d="m192 168.4 13.9 42.7-36.3-26.4h44.8l-36.3 26.4zm75.2 24.5 13.9 42.6-36.3-26.3h44.9l-36.3 26.3zm46.5 64 13.9 42.6-36.3-26.3h44.9l-36.3 26.3zm0 79.1 13.9 42.6-36.3-26.3h44.9l-36.3 26.3zm-46.5 64 13.9 42.6-36.3-26.3h44.9l-36.3 26.3zM192 424.4l13.9 42.7-36.3-26.4h44.8l-36.3 26.4zM116.8 400l13.8 42.6-36.3-26.3h44.9l-36.3 26.3zm-46.5-64L84 378.6l-36.3-26.3h44.9l-36.3 26.3zm0-79.1L84 299.5l-36.3-26.3h44.9l-36.3 26.3zm46.5-64 13.8 42.6-36.3-26.3h44.9l-36.3 26.3z"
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
export class SiCvFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 512 512');
}
