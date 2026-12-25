import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siVcFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#fcd022" d="M0 0h512v512H0z" />
    <svg:path fill="#002674" d="M0 0h128v512H0z" />
    <svg:path
      fill="#007c2e"
      d="M384 0h128v512H384zM198.4 166.3l48 83.1-48 83.2-48-83.2zm115.2 0 48 83.1-48 83.2-48-83.2zM256 266l48 83.2-48 83.1-48-83.1z"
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
export class SiVcFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 512 512');
}
