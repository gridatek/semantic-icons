import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siSsFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#fff" d="M0 0h640v480H0z" />
    <svg:path fill="#000001" d="M0 0h640v143.2H0z" />
    <svg:path fill="#da121a" d="M0 168.4h640v143.2H0z" />
    <svg:path fill="#078930" d="M0 336.8h640V480H0z" />
    <svg:path fill="#00b6f2" d="m0 0 415.7 240L0 480z" />
    <svg:path
      fill="#fcdd09"
      d="m138.6 160 17.9 55.3h58.2l-47.1 34.1 18 55.3-47-34.1-47.1 34.1 18-55.3-47-34.1h58.1z"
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
export class SiSsFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
