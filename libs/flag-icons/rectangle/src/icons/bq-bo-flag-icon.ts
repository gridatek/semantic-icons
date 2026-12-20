import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siBqBoFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#fff" d="M0 0h640v480H0z" />
    <svg:path fill="#003087" d="M640 0v480H0z" />
    <svg:path fill="gold" d="M0 200V0h266.7z" />
    <svg:g fill="#101820" transform="translate(177.8 206.7)scale(2.37037)">
      <svg:path d="M0-45 26 0 0 45-26 0zM45 0 0 26-45 0 0-26z" />
      <svg:circle r="39" />
      <svg:circle r="33.8" fill="#fff" />
      <svg:path fill="#d50032" d="m0 22.5-19.5-33.7h39zm0-45 19.5 33.8h-39z" />
    </svg:g>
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
export class SiBqBoFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
