import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siRulerIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M5 3h3v3c0 .27 .105 .52 .293 .71c.187 .18 .442 .29 .707 .29c.265 0 .52 -.11 .707 -.29c.188 -.19 .293 -.44 .293 -.71v-3h2v4c0 .27 .105 .52 .293 .71c.187 .18 .442 .29 .707 .29c.265 0 .52 -.11 .707 -.29c.188 -.19 .293 -.44 .293 -.71v-4h2v3c0 .27 .105 .52 .293 .71c.187 .18 .442 .29 .707 .29c.265 0 .52 -.11 .707 -.29c.188 -.19 .293 -.44 .293 -.71v-3h1c.53 0 1.039 .21 1.414 .59c.375 .37 .586 .88 .586 1.41v5c0 .53 -.211 1.04 -.586 1.41c-.375 .38 -.884 .59 -1.414 .59h-7v7c0 .53 -.211 1.04 -.586 1.41c-.375 .38 -.884 .59 -1.414 .59h-5c-.53 0 -1.039 -.21 -1.414 -.59c-.375 -.37 -.586 -.88 -.586 -1.41v-1h3c.265 0 .52 -.11 .707 -.29c.188 -.19 .293 -.44 .293 -.71c0 -.27 -.105 -.52 -.293 -.71c-.187 -.18 -.442 -.29 -.707 -.29h-3v-2h4c.265 0 .52 -.11 .707 -.29c.188 -.19 .293 -.44 .293 -.71c0 -.27 -.105 -.52 -.293 -.71c-.187 -.18 -.442 -.29 -.707 -.29h-4v-2h3c.265 0 .52 -.11 .707 -.29c.188 -.19 .293 -.44 .293 -.71c0 -.27 -.105 -.52 -.293 -.71c-.187 -.18 -.442 -.29 -.707 -.29h-3v-3c0 -.53 .211 -1.04 .586 -1.41c.375 -.38 .884 -.59 1.414 -.59z"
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
export class SiRulerIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
