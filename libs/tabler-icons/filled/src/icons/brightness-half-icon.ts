import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siBrightnessHalfIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M6 5h3.086l2.207 -2.207a1 1 0 0 1 1.414 0l2.207 2.207h3.086a1 1 0 0 1 1 1v3.086l2.207 2.207a1 1 0 0 1 0 1.414l-2.207 2.207v3.086a1 1 0 0 1 -1 1h-3.086l-2.207 2.207a1 1 0 0 1 -1.414 0l-2.207 -2.207h-3.086a1 1 0 0 1 -1 -1v-3.086l-2.207 -2.207a1 1 0 0 1 0 -1.414l2.207 -2.207v-3.086a1 1 0 0 1 1 -1zm6 3a4 4 0 0 0 0 8a1 1 0 0 0 1 -1v-6a1 1 0 0 0 -1 -1z"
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
export class SiBrightnessHalfIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
