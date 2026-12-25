import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siTlFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#cb000f" d="M0 0h512v512H0z" />
    <svg:path fill="#f8c00c" d="m0 0 512 256L0 512z" />
    <svg:path fill="#000001" d="m0 0 341.3 256L0 512z" />
    <svg:path
      fill="#fff"
      d="m79.1 178 108.6 120.7L28.8 265l148.3-66L96 339.5z"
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
export class SiTlFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 512 512');
}
