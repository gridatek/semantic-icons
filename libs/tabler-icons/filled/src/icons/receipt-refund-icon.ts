import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siReceiptRefundIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M4 21v-16a3 3 0 0 1 3 -3h10a3 3 0 0 1 3 3v16a1 1 0 0 1 -1.555 .832l-2.318 -1.545l-1.42 1.42a1 1 0 0 1 -1.414 0l-1.293 -1.293l-1.293 1.293a1 1 0 0 1 -1.414 0l-1.42 -1.42l-2.318 1.545a1 1 0 0 1 -1.555 -.832zm10 -9v2a1 1 0 0 0 2 0v-2a3 3 0 0 0 -3 -3h-1.586l.293 -.293a1 1 0 0 0 -1.414 -1.414l-2 2a1 1 0 0 0 .005 1.419l1.995 1.995a1 1 0 0 0 1.414 -1.414l-.293 -.293h1.586a1 1 0 0 1 1 1z"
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
export class SiReceiptRefundIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
