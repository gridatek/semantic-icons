import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siNfcIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M3 7a4 4 0 0 1 4 -4h6a1 1 0 0 0 0 2a2 2 0 0 1 2 2v8.586l-3.293 -3.293a1 1 0 0 0 -1.414 1.414l5 5a1 1 0 0 0 1.707 -.707v-11a4 4 0 0 0 -4 -4h4a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-6a1 1 0 0 0 0 -2a2 2 0 0 1 -2 -2v-8.586l3.293 3.293a1 1 0 0 0 1.414 -1.414l-5 -5a1 1 0 0 0 -1.707 .707v11a4 4 0 0 0 4 4h-4a4 4 0 0 1 -4 -4v-10z"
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
export class SiNfcIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
