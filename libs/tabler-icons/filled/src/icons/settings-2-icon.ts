import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siSettings2Icon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M20.369 5.401a3.225 3.225 0 0 1 1.631 2.823v7.278a3.212 3.212 0 0 1 -.451 1.641a3.24 3.24 0 0 1 -1.225 1.183l-6.751 4.271a3.269 3.269 0 0 1 -3.146 0l-6.748 -4.269a3.225 3.225 0 0 1 -1.679 -2.824v-7.287a3.21 3.21 0 0 1 .451 -1.641a3.24 3.24 0 0 1 1.225 -1.182l6.749 -3.98a3.33 3.33 0 0 1 3.216 0l6.728 3.987zm-12.369 6.599a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"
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
export class SiSettings2Icon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
