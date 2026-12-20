import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siMoodSingIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M2 12c0 -2.65 1.054 -5.2 2.929 -7.07c1.875 -1.88 4.419 -2.93 7.071 -2.93c2.652 0 5.196 1.05 7.071 2.93c1.875 1.87 2.929 4.42 2.929 7.07c0 2.65 -1.054 5.2 -2.929 7.07c-1.875 1.88 -4.419 2.93 -7.071 2.93c-2.652 0 -5.196 -1.05 -7.071 -2.93c-1.875 -1.87 -2.929 -4.42 -2.929 -7.07zm6 -3c0 .27 .105 .52 .293 .71c.188 .18 .442 .29 .707 .29c.265 0 .52 -.11 .707 -.29c.188 -.19 .293 -.44 .293 -.71c0 -.27 -.105 -.52 -.293 -.71c-.188 -.18 -.442 -.29 -.707 -.29c-.265 0 -.52 .11 -.707 .29c-.188 .19 -.293 .44 -.293 .71zm6 0c0 .27 .105 .52 .293 .71c.188 .18 .442 .29 .707 .29c.265 0 .52 -.11 .707 -.29c.188 -.19 .293 -.44 .293 -.71c0 -.27 -.105 -.52 -.293 -.71c-.188 -.18 -.442 -.29 -.707 -.29c-.265 0 -.52 .11 -.707 .29c-.188 .19 -.293 .44 -.293 .71zm-1 6c0 .53 .211 1.04 .586 1.41c.375 .38 .884 .59 1.414 .59c.53 0 1.039 -.21 1.414 -.59c.375 -.37 .586 -.88 .586 -1.41c0 -.53 -.211 -1.04 -.586 -1.41c-.375 -.38 -.884 -.59 -1.414 -.59c-.53 0 -1.039 .21 -1.414 .59c-.375 .37 -.586 .88 -.586 1.41z"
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
export class SiMoodSingIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
