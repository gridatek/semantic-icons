import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siBallBasketballIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M11 21.951c-4.724 -.469 -8.482 -4.226 -8.951 -8.951h.951a8 8 0 0 1 8 8v.951zm-8.951 -10.951a9.971 9.971 0 0 1 2.208 -5.329l14.072 14.072a9.971 9.971 0 0 1 -5.329 2.208v-.951a10 10 0 0 0 -10 -10h-.951zm19.902 2a9.971 9.971 0 0 1 -2.208 5.329l-14.072 -14.072a9.971 9.971 0 0 1 5.329 -2.208v.951a10 10 0 0 0 10 10h.951zm-8.951 -10.951c4.724 .469 8.482 4.226 8.951 8.951h-.951a8 8 0 0 1 -8 -8v-.951zm5.35 2.601a1 1 0 0 0 -.707 .293l.707 -.293z"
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
export class SiBallBasketballIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
