import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siMarkdownIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M2 7a3 3 0 0 1 3 -3h14a3 3 0 0 1 3 3v10a3 3 0 0 1 -3 3h-14a3 3 0 0 1 -3 -3v-10zm4 2v6a1 1 0 0 0 2 0v-3.586l.293 .293a1 1 0 0 0 1.414 0l.293 -.293v3.586a1 1 0 0 0 2 0v-6a1 1 0 0 0 -1.707 -.707l-1.293 1.293l-1.293 -1.293a1 1 0 0 0 -1.707 .707zm9 3.586l-.293 -.293a1 1 0 0 0 -1.414 1.414l1.997 1.997a1.006 1.006 0 0 0 .032 .031a.997 .997 0 0 0 1.356 0a1.006 1.006 0 0 0 .032 -.031l1.997 -1.997a1 1 0 0 0 -1.414 -1.414l-.293 .293v-3.586a1 1 0 0 0 -2 0v3.586z"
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
export class SiMarkdownIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
