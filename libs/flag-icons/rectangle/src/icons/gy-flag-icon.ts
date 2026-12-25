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
    <svg:path fill="#2a936a" d="M0 0h640v480H0z" />
    <svg:path fill="#fff" d="m0 0 640 240L0 480z" />
    <svg:path fill="#ffc20e" d="m0 17 594.4 223L0 463z" />
    <svg:path fill="#000001" d="m0 0 320 240L0 480z" />
    <svg:path fill="#be1e2d" d="m0 20 293.3 220L0 460z" />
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

  readonly viewBox = input<string>('0 0 640 480');
}
