import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siMaFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#c1272d" d="M640 0H0v480h640z" />
    <svg:path
      fill="none"
      stroke="#006233"
      stroke-width="11.4"
      d="M320 138.5 379.7 322 223.4 208.6h193.2L260.3 322.1z"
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
export class SiMaFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
