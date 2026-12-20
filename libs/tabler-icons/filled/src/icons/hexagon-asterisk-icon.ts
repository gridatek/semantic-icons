import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siHexagonAsteriskIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M20.369 5.401a3.225 3.225 0 0 1 1.631 2.823v7.278a3.212 3.212 0 0 1 -.451 1.641a3.24 3.24 0 0 1 -1.225 1.183l-6.751 4.271a3.27 3.27 0 0 1 -3.146 0l-6.75 -4.27a3.23 3.23 0 0 1 -1.677 -2.822v-7.288a3.21 3.21 0 0 1 .451 -1.641a3.24 3.24 0 0 1 1.225 -1.182l6.749 -3.98a3.33 3.33 0 0 1 3.216 0l6.728 3.987zm-7.369 10.099v-1.631l1.445 .963a1 1 0 0 0 1.11 -1.664l-1.752 -1.168l1.752 -1.168a1 1 0 0 0 -1.11 -1.664l-1.445 .963v-1.631a1 1 0 0 0 -2 0v1.631l-1.445 -.963a1 1 0 0 0 -1.11 1.664l1.752 1.168l-1.752 1.168a1 1 0 0 0 1.11 1.664l1.445 -.963v1.631a1 1 0 0 0 2 0z"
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
export class SiHexagonAsteriskIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
