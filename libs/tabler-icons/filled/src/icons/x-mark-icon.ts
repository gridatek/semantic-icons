import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siXMarkIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M12 17.414l-2.937 2.937a2.21 2.21 0 0 1 -3.126 0l-2.288 -2.288a2.21 2.21 0 0 1 0 -3.126l2.937 -2.937l-2.937 -2.937a2.21 2.21 0 0 1 0 -3.126l2.288 -2.288a2.21 2.21 0 0 1 3.126 0l2.937 2.937l2.937 -2.937a2.21 2.21 0 0 1 3.126 0l2.288 2.288a2.21 2.21 0 0 1 0 3.126l-2.937 2.937l2.937 2.937a2.21 2.21 0 0 1 0 3.126l-2.288 2.288a2.21 2.21 0 0 1 -3.126 0l-2.937 -2.937z"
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
export class SiXMarkIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
