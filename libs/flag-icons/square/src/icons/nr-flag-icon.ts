import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siNrFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#002170" fill-rule="evenodd" d="M-140 0H884v512H-140z" />
    <svg:path fill="#ffb20d" fill-rule="evenodd" d="M-140 234H884v43.8H-140z" />
    <svg:path
      fill="#fff"
      fill-rule="evenodd"
      d="m172.8 438-33-33-10.5 45.4-12-45-32 34 12.2-45L53 407.8 86 375l-45.4-10.7 45-12-34-32 45 12.2L83 288l32.8 33 10.6-45.4 12.1 45 31.8-34-12 45 44.5-13.4-33 32.8 45.4 10.6-45 12 34 32-45-12.2z"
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
export class SiNrFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 512 512');
}
