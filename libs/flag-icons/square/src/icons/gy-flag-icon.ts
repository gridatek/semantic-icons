import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siGyFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#2a936a" d="M0 0h512v512H0z" />
    <svg:path fill="#fff" d="m0 0 512 256L0 512z" />
    <svg:path fill="#ffc20e" d="m0 19 473.8 237L0 493z" />
    <svg:path fill="#000001" d="m0 0 256 256L0 512z" />
    <svg:path fill="#be1e2d" d="M0 24.1 231.9 256 0 487.9z" />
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
export class SiGyFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 512 512');
}
