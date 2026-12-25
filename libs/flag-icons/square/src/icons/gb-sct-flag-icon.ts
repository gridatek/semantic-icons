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
    <svg:path fill="#0065bd" d="M0 0h512v512H0z" />
    <svg:path fill="#fff" d="M0 0h72.4L512 439.6V512h-72.4L0 72.4z" />
    <svg:path fill="#fff" d="M512 0v72.4L72.4 512H0v-72.4L439.6 0z" />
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

  readonly viewBox = input<string>('0 0 512 512');
}
