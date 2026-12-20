import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siFreezeRowIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M2 5c0 -.796 .32 -1.559 .88 -2.121c.56 -.563 1.32 -.879 2.12 -.879h4.09l-6 6h-1.09v-3zm9.91 -3h2.68l-6 6h-2.68l6 -6zm5.5 0h1.59c.32 0 .63 .05 .94 .149l-5.85 5.851h-2.68l6 -6zm4.12 1.385c.31 .482 .47 1.043 .47 1.615v3h-5.09l4.62 -4.615zm.47 6.615v9c0 .796 -.32 1.559 -.88 2.121c-.56 .563 -1.32 .879 -2.12 .879h-14c-.8 0 -1.56 -.316 -2.12 -.879c-.56 -.562 -.88 -1.325 -.88 -2.121v-9h20z"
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
export class SiFreezeRowIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
