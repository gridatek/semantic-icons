import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siVignetteIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M22 12a10 10 0 1 1 -20 0a10 10 0 1 1 20 0m-15.98 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0m5 -5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0m5 5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0m-5 5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0m-3.537 -8.532a1 1 0 1 0 2 0a1 1 0 1 0 -2 0m7.071 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0m0 7.071a1 1 0 1 0 2 0a1 1 0 1 0 -2 0m-7.071 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"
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
export class SiVignetteIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
