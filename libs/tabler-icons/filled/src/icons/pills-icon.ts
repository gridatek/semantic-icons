import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siPillsIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M8 14a6 6 0 0 1 -6 -6a5.992 5.992 0 0 1 1.109 -3.476l8.367 8.367a5.992 5.992 0 0 1 -3.476 1.109zm-3.476 -10.891a5.992 5.992 0 0 1 3.476 -1.109a6 6 0 0 1 6 6a5.992 5.992 0 0 1 -1.109 3.476l-8.367 -8.367zm12.476 18.891a4.993 4.993 0 0 1 -2.757 -.828l6.929 -6.929a4.993 4.993 0 0 1 .828 2.757a5 5 0 0 1 -5 5zm-4.172 -2.243a4.993 4.993 0 0 1 -.828 -2.757a5 5 0 0 1 5 -5a4.993 4.993 0 0 1 2.757 .828l-6.929 6.929z"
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
export class SiPillsIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
