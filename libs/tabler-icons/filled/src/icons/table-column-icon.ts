import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siTableColumnIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M2 5a3 3 0 0 1 3 -3h3.586l-6.586 6.586v-3.586zm7 -.586v2.172l-7 7v-2.172l7 -7zm0 5v2.172l-7 7v-2.172l7 -7zm0 5v2.172l-5.175 5.175a3.007 3.007 0 0 1 -1.219 -.953l6.394 -6.394zm0 5v2.586h-2.586l2.586 -2.586zm2.414 -17.414h7.586a3 3 0 0 1 3 3v4h-11v-6.586l.414 -.414zm-.414 9h11v8a3 3 0 0 1 -3 3h-8v-11z"
    />
  `,
  host: {
    role: 'img',
    '[attr.aria-hidden]': 'ariaHidden()',
    '[attr.xmlns]': 'xmlns',
    '[attr.width]': 'width()',
    '[attr.height]': 'height()',
    '[attr.viewBox]': 'viewBox()',
    '[attr.fill]': 'fill()',
  },
  styles: ``,
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiTableColumnIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
