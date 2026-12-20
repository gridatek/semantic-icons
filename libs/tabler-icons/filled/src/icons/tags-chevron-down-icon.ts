import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siTagsChevronDownIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M4 8.057v-5.057a1 1 0 0 1 1.581 -.814l6.419 4.585l6.419 -4.585a1 1 0 0 1 1.581 .814v5.057l-8 5.714l-8 -5.714zm0 8.389v-5.931l6.941 4.958a1.78 1.78 0 0 0 2.118 0l6.941 -4.958v5.912a2.04 2.04 0 0 1 -.806 1.663l-6.135 4.383a1.78 1.78 0 0 1 -2.118 0l-6.111 -4.365a1.956 1.956 0 0 1 -.62 -.741a2.111 2.111 0 0 1 -.21 -.921z"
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
export class SiTagsChevronDownIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
