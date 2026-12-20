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
    <svg:path fill="#da121a" d="M0 179.6h512v152.7H0z" />
    <svg:path fill="#078930" d="M0 359.3h512V512H0z" />
    <svg:path fill="#00b6f2" d="m0 0 433 256L0 512z" />
    <svg:path
      fill="#fcdd09"
      d="m144.3 170.7 19.2 58.9h62l-50.2 36.5 19.2 58.9-50.2-36.4L94.2 325l19.1-58.9-50.1-36.5h62z"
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
