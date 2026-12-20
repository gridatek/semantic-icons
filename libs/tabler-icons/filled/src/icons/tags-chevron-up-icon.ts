import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siTagsChevronUpIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M4 21v-5.057l8 -5.714l8 5.714v5.057a1 1 0 0 1 -1.581 .814l-6.419 -4.585l-6.419 4.585a1 1 0 0 1 -1.581 -.814zm0 -7.515v-5.931a2.111 2.111 0 0 1 .21 -.921a1.956 1.956 0 0 1 .62 -.741l6.111 -4.365a1.78 1.78 0 0 1 2.118 0l6.112 4.365a1.956 1.956 0 0 1 .619 .741a2.111 2.111 0 0 1 .21 .921v5.931l-6.941 -4.958a1.78 1.78 0 0 0 -2.118 0l-6.941 4.958z"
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
export class SiTagsChevronUpIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
