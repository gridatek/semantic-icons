import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siSecretPhrasesIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M19 4a3 3 0 0 1 3 3v10a3 3 0 0 1 -3 3h-14a3 3 0 0 1 -3 -3v-10a3 3 0 0 1 3 -3h14zm-12 4a1 1 0 0 0 0 2h3a1 1 0 0 0 0 -2h-3zm7 0a1 1 0 0 0 0 2h3a1 1 0 0 0 0 -2h-3zm-7 3a1 1 0 0 0 0 2h3a1 1 0 0 0 0 -2h-3zm7 0a1 1 0 0 0 0 2h3a1 1 0 0 0 0 -2h-3zm-7 3a1 1 0 0 0 0 2h3a1 1 0 0 0 0 -2h-3zm7 0a1 1 0 0 0 0 2h3a1 1 0 0 0 0 -2h-3z"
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
export class SiSecretPhrasesIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
