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
    <svg:path fill="#007749" d="M0 0h640v480H0z" />
    <svg:path fill="#000001" d="m0 0 320 240L0 480zm640 0L320 240l320 240z" />
    <svg:path fill="#ffb81c" d="M0 0h66.7L640 430v50h-66.7L0 50z" />
    <svg:path fill="#ffb81c" d="M640 0v50L66.7 480H0v-50L573.3 0z" />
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

  readonly viewBox = input<string>('0 0 640 480');
}
