import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siThFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#a51931" d="M0 0h512v512H0z" />
    <svg:path fill="#f4f5f8" d="M0 85.3h512v341.4H0z" />
    <svg:path fill="#2d2a4a" d="M0 170.7h512v170.6H0z" />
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
export class SiThFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 512 512');
}
