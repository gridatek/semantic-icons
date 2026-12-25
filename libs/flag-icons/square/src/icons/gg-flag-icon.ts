import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siGgFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#fff" d="M0 0h512v512H0z" />
    <svg:path fill="#e8112d" d="M192 0h128v512H192z" />
    <svg:path fill="#e8112d" d="M0 192h512v128H0z" />
    <svg:path
      fill="#f9dd16"
      d="m64 298.7 21.3-21.4h149.4v149.4L213.3 448h85.4l-21.4-21.3V277.3h149.4l21.3 21.4v-85.4l-21.3 21.4H277.3V85.3L298.7 64h-85.4l21.4 21.3v149.4H85.3L64 213.3z"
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
export class SiGgFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 512 512');
}
