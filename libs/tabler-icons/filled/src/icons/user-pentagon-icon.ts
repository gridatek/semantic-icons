import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siUserPentagonIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M13.751 1.359l8.021 5.828a2.978 2.978 0 0 1 1.082 3.33l-3.064 9.43a2.977 2.977 0 0 1 -.79 1.248v-1.195a5 5 0 0 0 -5 -5h-4a5 5 0 0 0 -5 5v1.195a2.977 2.977 0 0 1 -.79 -1.248l-3.064 -9.43a2.978 2.978 0 0 1 1.083 -3.33l8.02 -5.828a2.978 2.978 0 0 1 3.502 0zm3.249 20.646a3.003 3.003 0 0 1 -.042 0h-9.916a3.003 3.003 0 0 1 -.042 0v-2.005a3 3 0 0 1 3 -3h4a3 3 0 0 1 3 3v2.005zm-5 -8.005a4 4 0 1 0 0 -8a4 4 0 1 0 0 8"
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
export class SiUserPentagonIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
