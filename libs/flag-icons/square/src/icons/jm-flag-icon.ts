import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siJmFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#007749" d="M0 0h512v512H0z" />
    <svg:path fill="#000001" d="m0 0 256 256L0 512zm512 0L256 256l256 256z" />
    <svg:path fill="#ffb81c" d="M0 0h60.3L512 451.7V512h-60.3L0 60.3z" />
    <svg:path fill="#ffb81c" d="M512 0v60.3L60.3 512H0v-60.3L451.7 0z" />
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
export class SiJmFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 512 512');
}
