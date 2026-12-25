import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siEsPvFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#d52b1e" d="M0 0h512v512H0z" />
    <svg:path fill="#009b48" d="M0 0h55.6L512 456.4V512h-55.6L0 55.6z" />
    <svg:path fill="#009b48" d="M512 0v55.6L55.6 512H0v-55.6L456.4 0z" />
    <svg:path fill="#fff" d="M216.7 0h78.6v512h-78.6z" />
    <svg:path fill="#fff" d="M0 216.7h512v78.6H0z" />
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
export class SiEsPvFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 512 512');
}
