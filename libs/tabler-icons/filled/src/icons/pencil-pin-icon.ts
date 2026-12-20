import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siPencilPinIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M8 21h-4a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 .293 -.707l8.793 -8.793l5.414 5.414l-8.793 8.793a1 1 0 0 1 -.707 .293zm5.5 -15.914l.293 -.293a3.828 3.828 0 0 1 5.414 5.414l-.293 .293l-5.414 -5.414zm2.672 15.742a3.999 3.999 0 1 1 5.657 -.001c-.373 .374 -1.101 1.02 -2.183 1.936a1 1 0 0 1 -1.288 .004c-1.027 -.86 -1.755 -1.506 -2.186 -1.939zm2.828 -3.828a1 1 0 1 0 0 2a1 1 0 1 0 0 -2"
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
export class SiPencilPinIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
