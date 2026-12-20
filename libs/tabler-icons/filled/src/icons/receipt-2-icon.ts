import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siReceipt2Icon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M4 21v-16a3 3 0 0 1 3 -3h10a3 3 0 0 1 3 3v16a1 1 0 0 1 -1.555 .832l-2.318 -1.545l-1.42 1.42a1 1 0 0 1 -1.414 0l-1.293 -1.293l-1.293 1.293a1 1 0 0 1 -1.414 0l-1.42 -1.42l-2.318 1.545a1 1 0 0 1 -1.555 -.832zm7.5 -12h2.5a1 1 0 0 0 0 -2h-1v-.5a1 1 0 0 0 -2 0v.55a2.499 2.499 0 0 0 .5 4.95h1a.5 .5 0 0 1 0 1h-2.5a1 1 0 0 0 0 2h1v.5a1 1 0 0 0 2 0v-.55a2.499 2.499 0 0 0 -.5 -4.95h-1a.5 .5 0 0 1 0 -1z"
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
export class SiReceipt2Icon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
