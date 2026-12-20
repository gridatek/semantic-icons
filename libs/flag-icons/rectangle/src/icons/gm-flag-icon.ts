import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siGmFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:defs>
      <svg:clipPath id="gm-a">
        <svg:path fill-opacity=".7" d="M0-48h640v480H0z" />
      </svg:clipPath>
    </svg:defs>
    <svg:g
      fill-rule="evenodd"
      stroke-width="1pt"
      clip-path="url(#gm-a)"
      transform="translate(0 48)"
    >
      <svg:path fill="#ce1126" d="M0-128h640V85.3H0z" />
      <svg:path fill="#fff" d="M0 85.3h640V121H0z" />
      <svg:path fill="#0c1c8c" d="M0 120.9h640V263H0z" />
      <svg:path fill="#fff" d="M0 263.1h640v35.6H0z" />
      <svg:path fill="#3a7728" d="M0 298.7h640V512H0z" />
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
export class SiGmFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
