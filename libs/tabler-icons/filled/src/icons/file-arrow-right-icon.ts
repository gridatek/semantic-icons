import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siFileArrowRightIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M17 22h-10a3 3 0 0 1 -3 -3v-14a3 3 0 0 1 3 -3h6v5a2 2 0 0 0 2 2h5v10a3 3 0 0 1 -3 3zm-2 -19.414l4.414 4.414h-4.414v-4.414zm-2.414 11.414h-3.586a1 1 0 0 0 0 2h3.586l-.793 .793a1 1 0 0 0 1.414 1.414l2.497 -2.497a1.006 1.006 0 0 0 .031 -.032a.997 .997 0 0 0 0 -1.356a1.006 1.006 0 0 0 -.031 -.032l-2.497 -2.497a1 1 0 0 0 -1.414 1.414l.793 .793z"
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
export class SiFileArrowRightIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
