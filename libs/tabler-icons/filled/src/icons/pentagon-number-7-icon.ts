import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siPentagonNumber7Icon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M13.751 1.359l8.021 5.828a2.978 2.978 0 0 1 1.082 3.33l-3.064 9.43a2.978 2.978 0 0 1 -2.832 2.058h-9.916a2.978 2.978 0 0 1 -2.832 -2.058l-3.064 -9.43a2.978 2.978 0 0 1 1.083 -3.33l8.02 -5.828a2.978 2.978 0 0 1 3.502 0zm-3.751 5.641a1 1 0 0 0 0 2h2.719l-1.689 6.758a1 1 0 0 0 1.94 .484l2 -8a1 1 0 0 0 -.97 -1.242h-4z"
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
export class SiPentagonNumber7Icon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
