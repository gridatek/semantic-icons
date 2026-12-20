import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siCreativeCommonsNcIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M12 22a10 10 0 0 1 -10 -10a9.992 9.992 0 0 1 2.257 -6.329l3.915 3.915a2.499 2.499 0 0 0 2.328 3.414h3a.5 .5 0 0 1 0 1h-4.5a1 1 0 0 0 0 2h2v1a1 1 0 0 0 2 0v-1h.5a2.499 2.499 0 0 0 .914 -.172l3.915 3.915a9.992 9.992 0 0 1 -6.329 2.257zm3.828 -7.586a2.499 2.499 0 0 0 -2.328 -3.414h-3a.5 .5 0 0 1 0 -1h4.5a1 1 0 0 0 0 -2h-2v-1a1 1 0 0 0 -2 0v1h-.5a2.499 2.499 0 0 0 -.914 .172l-3.915 -3.915a9.992 9.992 0 0 1 6.329 -2.257a10 10 0 0 1 10 10a9.992 9.992 0 0 1 -2.257 6.329l-3.915 -3.915z"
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
export class SiCreativeCommonsNcIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
