import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siDjFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#6ab2e7" d="M0 0h640v480H0z" />
    <svg:path fill="#12ad2b" d="M0 240h640v240H0z" />
    <svg:path fill="#fffefe" d="m0 0 415.7 240L0 480z" />
    <svg:path fill="#d7141a" d="m159 180 39 120-102-74.2h126.2L120 300z" />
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
export class SiDjFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
