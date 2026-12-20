import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siWashDryHangIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M2 6a3.993 3.993 0 0 1 .55 -2.025l.744 .743c2.894 2.889 5.813 4.284 8.707 4.282c2.894 -.002 5.812 -1.4 8.706 -4.293l.739 -.739a3.993 3.993 0 0 1 .554 2.032v12a4 4 0 0 1 -4 4h-12a4 4 0 0 1 -4 -4v-12zm1.961 -3.442a3.993 3.993 0 0 1 2.039 -.558h12a3.993 3.993 0 0 1 2.032 .554l-.739 .739c-2.439 2.438 -4.854 3.706 -7.294 3.707c-2.439 .002 -4.854 -1.263 -7.293 -3.698l-.745 -.744z"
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
export class SiWashDryHangIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
