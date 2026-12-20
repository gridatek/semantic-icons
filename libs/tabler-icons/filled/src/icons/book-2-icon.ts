import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siBook2Icon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M20 20c0 .265 -.11 .519 -.29 .707c-.19 .188 -.44 .293 -.71 .293h-12c-.8 0 -1.56 -.316 -2.12 -.879c-.56 -.563 -.88 -1.325 -.88 -2.121c0 -1.657 1.34 -3 3 -3h13v5z"
    />
    <svg:path
      d="M19 3c.27 0 .52 .105 .71 .293c.18 .188 .29 .442 .29 .707v9h-13c-1.13 0 -2.16 .372 -3 1v-8c0 -.796 .32 -1.558 .88 -2.121c.56 -.563 1.32 -.879 2.12 -.879h12zm-10 4c-.27 0 -.52 .105 -.71 .293c-.18 .188 -.29 .442 -.29 .707c0 .265 .11 .519 .29 .707c.19 .188 .44 .293 .71 .293h6c.27 0 .52 -.105 .71 -.293c.18 -.188 .29 -.442 .29 -.707c0 -.265 -.11 -.519 -.29 -.707c-.19 -.188 -.44 -.293 -.71 -.293h-6z"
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
export class SiBook2Icon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
