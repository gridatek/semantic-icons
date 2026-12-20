import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siPointer2Icon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M14.549 14.072a.841 .841 0 0 0 -.479 .477l-2.201 5.643c-.245 .628 -.658 1.088 -1.145 1.388a2.857 2.857 0 0 1 -3.178 -.119c-.464 -.336 -.841 -.825 -1.038 -1.47l-4.382 -14.317c-.167 -.545 -.162 -1.081 -.031 -1.568a2.85 2.85 0 0 1 2.01 -2.009c.487 -.131 1.023 -.136 1.567 .03l14.32 4.382c.645 .197 1.133 .575 1.469 1.038a2.857 2.857 0 0 1 .119 3.177c-.3 .488 -.76 .9 -1.388 1.146l-5.643 2.202z"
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
export class SiPointer2Icon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
