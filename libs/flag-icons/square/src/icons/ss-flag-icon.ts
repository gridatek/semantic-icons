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
    <svg:path fill="#fff" d="M0 0h512v512H0z" />
    <svg:path fill="#000001" d="M0 0h512v152.7H0z" />
    <svg:path fill="#da121a" d="M0 179.7h512v152.7H0z" />
    <svg:path fill="#078930" d="M0 359.3h512V512H0z" />
    <svg:path fill="#00b6f2" d="m0 0 443.4 256L0 512z" />
    <svg:path
      fill="#fcdd09"
      d="M147.8 170.7 198 325 66.6 229.6H229L97.6 325z"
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

  readonly viewBox = input<string>('0 0 512 512');
}
