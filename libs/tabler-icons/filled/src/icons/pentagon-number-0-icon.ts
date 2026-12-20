import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siPentagonNumber0Icon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M13.751 1.359l8.021 5.828a2.978 2.978 0 0 1 1.082 3.33l-3.064 9.43a2.978 2.978 0 0 1 -2.832 2.058h-9.916a2.978 2.978 0 0 1 -2.832 -2.058l-3.064 -9.43a2.978 2.978 0 0 1 1.083 -3.33l8.02 -5.828a2.978 2.978 0 0 1 3.502 0zm-4.751 8.641v4a3 3 0 0 0 6 0v-4a3 3 0 0 0 -6 0zm2 0a1 1 0 0 1 2 0v4a1 1 0 0 1 -2 0v-4z"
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
export class SiPentagonNumber0Icon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
