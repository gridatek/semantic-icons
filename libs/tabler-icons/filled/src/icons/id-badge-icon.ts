import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siIdBadgeIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M4 6c0 -1.06 .421 -2.08 1.172 -2.83c.75 -.75 1.768 -1.17 2.828 -1.17h8c1.061 0 2.078 .42 2.828 1.17c.75 .75 1.172 1.77 1.172 2.83v12c0 1.06 -.421 2.08 -1.172 2.83c-.75 .75 -1.768 1.17 -2.828 1.17h-8c-1.061 0 -2.078 -.42 -2.828 -1.17c-.75 -.75 -1.172 -1.77 -1.172 -2.83v-12zm5 7c0 .8 .316 1.56 .879 2.12c.563 .56 1.326 .88 2.121 .88c.796 0 1.559 -.32 2.121 -.88c.563 -.56 .879 -1.32 .879 -2.12c0 -.8 -.316 -1.56 -.879 -2.12c-.563 -.56 -1.326 -.88 -2.121 -.88c-.796 0 -1.559 .32 -2.121 .88c-.563 .56 -.879 1.32 -.879 2.12zm1 -9c-.265 0 -.52 .11 -.707 .29c-.188 .19 -.293 .44 -.293 .71c0 .27 .105 .52 .293 .71c.188 .18 .442 .29 .707 .29h4c.265 0 .52 -.11 .707 -.29c.188 -.19 .293 -.44 .293 -.71c0 -.27 -.105 -.52 -.293 -.71c-.188 -.18 -.442 -.29 -.707 -.29h-4zm-1 14c-.265 0 -.52 .11 -.707 .29c-.188 .19 -.293 .44 -.293 .71c0 .27 .105 .52 .293 .71c.188 .18 .442 .29 .707 .29h6c.265 0 .52 -.11 .707 -.29c.188 -.19 .293 -.44 .293 -.71c0 -.27 -.105 -.52 -.293 -.71c-.188 -.18 -.442 -.29 -.707 -.29h-6z"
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
export class SiIdBadgeIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
