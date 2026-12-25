import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siGbSctFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#0065bd" d="M0 0h640v480H0z" />
    <svg:path fill="#fff" d="M0 0h80l560 420v60h-80L0 60z" />
    <svg:path fill="#fff" d="M640 0v60L80 480H0v-60L560 0z" />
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
export class SiGbSctFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
