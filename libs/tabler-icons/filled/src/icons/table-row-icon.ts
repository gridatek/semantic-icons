import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siTableRowIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M2 5a3 3 0 0 1 3 -3h3.586l-6.586 6.586v-3.586zm9.414 -3h2.172l-7 7h-2.172l7 -7zm-2 7l7 -7h2.172l-7 7h-2.172zm5 0l6.394 -6.394a3.007 3.007 0 0 1 .953 1.219l-5.175 5.175h-2.172zm5 0l2.586 -2.586v2.586h-2.586zm2.586 2v8a3 3 0 0 1 -3 3h-8v-11h11zm-13 11h-4a3 3 0 0 1 -3 -3v-7.586l.414 -.414h6.586v11z"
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
export class SiTableRowIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
