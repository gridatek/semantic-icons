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
    <svg:path fill="#fff" d="M0 0h512v512H0z" />
    <svg:path fill="#000001" d="M0 0h512v256H0z" />
    <svg:path
      fill="#fcd116"
      d="m125.1 200.3 66.7-12.7-56.7-37.3 66.5 13.7-38.2-56.2 56.2 38.1L206 79.4l37.3 56.8L256 69.5l12.8 66.7L306 79.4 292.4 146l56.2-38.1-38.2 56.2 66.5-13.7-56.7 37.3 66.7 12.7z"
    />
    <svg:path fill="#0072c6" d="M0 200.4h512v111.2H0z" />
    <svg:path fill="#ce1126" d="M0 0v512h512V0L256 512z" />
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

  readonly viewBox = input<string>('0 0 512 512');
}
