import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siNoCopyrightIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M12 22a10 10 0 0 1 -10 -10a9.992 9.992 0 0 1 2.257 -6.329l2.536 2.536a1 1 0 0 0 1.414 -1.414l-2.536 -2.536a9.992 9.992 0 0 1 6.329 -2.257a10 10 0 0 1 10 10a9.992 9.992 0 0 1 -2.257 6.329l-2.536 -2.536a1 1 0 0 0 -1.414 1.414l2.536 2.536a9.992 9.992 0 0 1 -6.329 2.257zm-1.443 -11.383a2.016 2.016 0 0 1 2.783 -.116a1 1 0 0 0 1.32 -1.502a4.016 4.016 0 0 0 -5.543 .23a3.993 3.993 0 0 0 0 5.542a4.016 4.016 0 0 0 5.543 .23a1 1 0 0 0 -1.32 -1.502a2.016 2.016 0 0 1 -2.783 -.116a1.993 1.993 0 0 1 0 -2.766z"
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
export class SiNoCopyrightIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
