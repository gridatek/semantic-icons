import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siChartDonut3Icon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M12 22a9.999 9.999 0 0 1 -6.947 -2.807l3.845 -3.271a4.995 4.995 0 0 0 8.002 -2.922h5.051a9.994 9.994 0 0 1 -9.951 9zm-4.391 -7.607l-3.849 3.275a9.986 9.986 0 0 1 -1.76 -5.668a9.994 9.994 0 0 1 9 -9.951v5.051a4.997 4.997 0 0 0 -4 4.9a4.992 4.992 0 0 0 .609 2.393zm5.391 -7.293v-5.051c4.724 .469 8.482 4.226 8.951 8.951h-5.051c-.398 -1.959 -1.941 -3.502 -3.9 -3.9z"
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
export class SiChartDonut3Icon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
