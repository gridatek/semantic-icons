import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siShirtSportIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M15.316 3.051l6 2a1 1 0 0 1 .684 .949v5a1 1 0 0 1 -1 1h-2v7a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-7h-2a1 1 0 0 1 -1 -1v-5a1 1 0 0 1 .684 -.949l6 -2a1 1 0 0 1 1.316 .949a2 2 0 0 0 4 0a1 1 0 0 1 1.316 -.949zm-4.816 6.949a1 1 0 0 0 0 2h1.156l-1.114 3.713a1 1 0 0 0 1.916 .574l1.5 -5a1 1 0 0 0 -.958 -1.287h-2.5z"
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
export class SiShirtSportIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
