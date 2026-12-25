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
    <svg:path fill="#6ab2e7" d="M0 0h512v512H0z" />
    <svg:path fill="#12ad2b" d="M0 256h512v256H0z" />
    <svg:path fill="#fffefe" d="m0 0 443.4 256L0 512z" />
    <svg:path fill="#d7141a" d="m169.7 192 41.6 128-109-79.1H237L128 320z" />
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

  readonly viewBox = input<string>('0 0 512 512');
}
