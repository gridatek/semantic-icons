import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siBsFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#00778b" d="M0 0h640v480H0z" />
    <svg:path fill="#ffc72c" d="M0 160h640v320H0z" />
    <svg:path fill="#00778b" d="M0 320h640v160H0z" />
    <svg:path fill="#000001" d="m0 0 415.7 240L0 480z" />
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
export class SiBsFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
