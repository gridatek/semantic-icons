import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siCfFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:defs>
      <svg:clipPath id="cf-a">
        <svg:path fill-opacity=".7" d="M-12.4 32h640v480h-640z" />
      </svg:clipPath>
    </svg:defs>
    <svg:g
      fill-rule="evenodd"
      clip-path="url(#cf-a)"
      transform="translate(12.4 -32)"
    >
      <svg:path fill="#003082" d="M-52 32h719.3v119H-52z" />
      <svg:path fill="#ffce00" d="M-52 391.6h719.3V512H-52z" />
      <svg:path fill="#289728" d="M-52 271.3h719.3v120.3H-52z" />
      <svg:path fill="#fff" d="M-52 151h719.3v120.3H-52z" />
      <svg:path fill="#d21034" d="M247.7 32.5h119.9V512H247.7z" />
      <svg:path
        fill="#ffce00"
        d="m99.3 137.7-31.5-21.8-31.3 22L47.4 101 16.9 78l38.2-1 12.5-36.3L80.3 77l38.1.7L88.2 101"
      />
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
export class SiCfFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
