import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siFileExcelIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M17 22h-10a3 3 0 0 1 -3 -3v-14a3 3 0 0 1 3 -3h6v5a2 2 0 0 0 2 2h5v10a3 3 0 0 1 -3 3zm-2 -19.414l4.414 4.414h-4.414v-4.414zm-.219 13.789l-1.5 -1.875l1.5 -1.875a1 1 0 0 0 -1.562 -1.25l-1.219 1.524l-1.219 -1.524a1 1 0 0 0 -1.562 1.25l1.5 1.875l-1.5 1.875a1 1 0 0 0 1.562 1.25l1.219 -1.524l1.219 1.524a1 1 0 0 0 1.562 -1.25z"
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
export class SiFileExcelIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
