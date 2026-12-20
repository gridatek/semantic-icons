import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siSparkleIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M21 13c-2.953 0 -4.991 .457 -6.267 1.733c-1.276 1.276 -1.733 3.314 -1.733 6.267a1 1 0 0 1 -2 0c0 -2.953 -.457 -4.991 -1.733 -6.267c-1.276 -1.276 -3.314 -1.733 -6.267 -1.733a1 1 0 0 1 0 -2c2.953 0 4.991 -.457 6.267 -1.733c1.276 -1.276 1.733 -3.314 1.733 -6.267a1 1 0 0 1 2 0c0 2.953 .457 4.991 1.733 6.267c1.276 1.276 3.314 1.733 6.267 1.733a1 1 0 0 1 0 2z"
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
export class SiSparkleIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
