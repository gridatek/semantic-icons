import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siCircleHalf2Icon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M11 21.951a9.994 9.994 0 0 1 -9 -9.951a9.994 9.994 0 0 1 9 -9.951v19.902zm11 -9.951a9.994 9.994 0 0 1 -9 9.951v-2.537l8.892 -8.891a10.085 10.085 0 0 1 .108 1.477zm-9 4.586v-2.172l7.57 -7.57a9.963 9.963 0 0 1 .721 1.451l-8.291 8.291zm0 -5v-2.172l5.234 -5.234a10.059 10.059 0 0 1 1.124 1.048l-6.358 6.358zm0 -5v-4.537a9.948 9.948 0 0 1 3.512 1.024l-3.512 3.513z"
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
export class SiCircleHalf2Icon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
