import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siWheelIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M16.763 20.795a9.983 9.983 0 0 1 -9.526 0l3.533 -4.988a4.003 4.003 0 0 0 2.46 0l3.533 4.988zm-1.843 -6.061a3.993 3.993 0 0 0 .954 -1.734h6.077a9.992 9.992 0 0 1 -3.534 6.67l-3.497 -4.936zm-9.337 4.936a9.992 9.992 0 0 1 -3.534 -6.67h6.077a3.993 3.993 0 0 0 .954 1.734l-3.497 4.936zm10.291 -8.67a3.993 3.993 0 0 0 -.954 -1.734l3.497 -4.936a9.992 9.992 0 0 1 3.534 6.67h-6.077zm-2.644 -2.807a4.003 4.003 0 0 0 -2.46 0l-3.533 -4.988a9.983 9.983 0 0 1 9.526 0l-3.533 4.988zm-4.15 1.073a3.993 3.993 0 0 0 -.954 1.734h-6.077a9.992 9.992 0 0 1 3.534 -6.67l3.497 4.936z"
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
export class SiWheelIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
