import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siSquareRoundedPercentageIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M12 2c3.967 0 6.419 .605 7.907 2.093c1.488 1.488 2.093 3.94 2.093 7.907c0 3.967 -.605 6.419 -2.093 7.907c-1.488 1.488 -3.94 2.093 -7.907 2.093c-3.967 0 -6.419 -.605 -7.907 -2.093c-1.488 -1.488 -2.093 -3.94 -2.093 -7.907c0 -3.967 .605 -6.419 2.093 -7.907c1.488 -1.488 3.94 -2.093 7.907 -2.093zm-3.707 12.368a1 1 0 0 0 1.414 1.414l6 -6a1 1 0 0 0 -1.414 -1.414l-6 6zm-.293 -5.263a1 1 0 1 0 2 0a1 1 0 1 0 -2 0m6 6.015a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"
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
export class SiSquareRoundedPercentageIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
