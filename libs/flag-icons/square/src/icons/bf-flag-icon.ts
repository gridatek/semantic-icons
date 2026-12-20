import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siBfFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:g fill-rule="evenodd">
      <svg:path fill="#ef2b2d" d="M512 511.6H.5V0H512z" />
      <svg:path fill="#009e49" d="M511.8 512H0V256.2h511.7z" />
    </svg:g>
    <svg:path
      fill="#fcd116"
      fill-rule="evenodd"
      d="m256 170.7 19.2 58.9h62L287 266.1l19.2 58.9-50.2-36.4-50.2 36.4 19.2-58.9-50.1-36.5h62z"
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
export class SiBfFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 512 512');
}
