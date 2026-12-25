import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siCdFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#007fff" d="M0 0h512v512H0z" />
    <svg:path fill="#f7d618" d="M0 372.5 476.3 0H512v139.5L35.7 512H0z" />
    <svg:path fill="#ce1021" d="M512 0v111.6L0 512V400.4z" />
    <svg:path fill="#f7d618" d="M124.6 33 184 216.1 28.3 103h192.5L65.2 216z" />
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
export class SiCdFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 512 512');
}
