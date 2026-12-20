import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siDeviceSimIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M6 2h8.5a1 1 0 0 1 .707 .293l4.5 4.5a1 1 0 0 1 .293 .707v12.5a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-16a2 2 0 0 1 2 -2zm3 8a1 1 0 0 0 0 2h2v5a1 1 0 0 0 2 0v-6a1 1 0 0 0 -1 -1h-3zm5 7a1 1 0 1 0 2 0a1 1 0 1 0 -2 0m0 -3a1 1 0 1 0 2 0a1 1 0 1 0 -2 0m0 -3a1 1 0 1 0 2 0a1 1 0 1 0 -2 0m-6 3a1 1 0 1 0 2 0a1 1 0 1 0 -2 0m0 3a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"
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
export class SiDeviceSimIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
