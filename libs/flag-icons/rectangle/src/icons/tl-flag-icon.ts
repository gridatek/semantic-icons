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
    <svg:path fill="#cb000f" d="M0 0h640v480H0z" />
    <svg:path fill="#f8c00c" d="m0 0 480 240L0 480z" />
    <svg:path fill="#000001" d="m0 0 320 240L0 480z" />
    <svg:path
      fill="#fff"
      d="m74.2 166.9 101.7 113.2-148.8-31.8 139-61.8L90 318.2z"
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

  readonly viewBox = input<string>('0 0 640 480');
}
