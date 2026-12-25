import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siBiFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#cf0921" d="M0 0h512v512H0z" />
    <svg:path fill="#18b637" d="m0 0 256 256L0 512zm512 0L256 256l256 256z" />
    <svg:path fill="#fff" d="M0 0h48.3L512 463.7V512h-48.3L0 48.3z" />
    <svg:path fill="#fff" d="M512 0v48.3L48.3 512H0v-48.3L463.7 0z" />
    <svg:circle cx="256" cy="256" r="145.1" fill="#fff" />
    <svg:path
      fill="#cf0921"
      fill-rule="evenodd"
      stroke="#18b637"
      stroke-width="3.9"
      d="m284.2 198.5-19.3.3-10 16.4-9.9-16.4-19-.3 9.4-17L226 165l19.3-.6 10-16.4 9.9 16.7h19l-9 17zM220 310.3h-19.4l-9.9 16.7-10-16.4-19.3-.6 9.4-16.7-9-17 19-.2 9.9-16.4 10 16.4 19.3.6-9.4 16.6zm130.4 0H331L321 327l-9.9-16.4-19-.6 9-16.7-9-17 19.3-.2 10-16.4 10 16.4 19 .6-9.4 16.6z"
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
export class SiBiFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 512 512');
}
