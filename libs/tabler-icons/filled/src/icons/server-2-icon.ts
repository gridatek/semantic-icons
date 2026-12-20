import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siServer2Icon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M2 7a4 4 0 0 1 4 -4h12a4 4 0 0 1 4 4v2a4.002 4.002 0 0 1 -1.354 3a4.002 4.002 0 0 1 1.354 3v2a4 4 0 0 1 -4 4h-12a4 4 0 0 1 -4 -4v-2a4.002 4.002 0 0 1 1.354 -3a4.002 4.002 0 0 1 -1.354 -3v-2zm5 0a1 1 0 1 0 0 2a1 1 0 1 0 0 -2m0 8a1 1 0 1 0 0 2a1 1 0 1 0 0 -2m10 -8h-6a1 1 0 0 0 0 2h6a1 1 0 0 0 0 -2zm0 8h-6a1 1 0 0 0 0 2h6a1 1 0 0 0 0 -2z"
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
export class SiServer2Icon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
