import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siBleachChlorineIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M4.949 19.999c-.463 -.024 -.947 -.157 -1.376 -.385c-.455 -.241 -.847 -.586 -1.111 -1.001a3 3 0 0 1 -.249 -2.739a1 1 0 0 1 .062 -.125l7.09 -12.233a3 3 0 0 1 5.25 0l7.09 12.233a1 1 0 0 1 .062 .126a3 3 0 0 1 -2.76 4.125l-14.059 -.001zm6.051 -6.999a1 1 0 0 0 0 -2h-1a3 3 0 0 0 0 6h1a1 1 0 0 0 0 -2h-1a1 1 0 0 1 0 -2h1zm4 -1a1 1 0 0 0 -2 0v4a1 1 0 0 0 1 1h2a1 1 0 0 0 0 -2h-1v-3z"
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
export class SiBleachChlorineIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
