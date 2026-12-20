import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siUserSquareRoundedIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M12 2c3.967 0 6.419 .605 7.907 2.093c1.488 1.488 2.093 3.94 2.093 7.907c0 3.967 -.605 6.419 -2.093 7.907a5.282 5.282 0 0 1 -.907 .724v-.631a5 5 0 0 0 -5 -5h-4a5 5 0 0 0 -5 5v.631a5.282 5.282 0 0 1 -.907 -.724c-1.488 -1.488 -2.093 -3.94 -2.093 -7.907c0 -3.967 .605 -6.419 2.093 -7.907c1.488 -1.488 3.94 -2.093 7.907 -2.093zm5 19.48c-1.315 .359 -2.956 .52 -5 .52c-2.044 0 -3.685 -.161 -5 -.52v-1.48a3 3 0 0 1 3 -3h4a3 3 0 0 1 3 3v1.48zm-5 -7.48a4 4 0 1 0 0 -8a4 4 0 1 0 0 8"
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
export class SiUserSquareRoundedIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
