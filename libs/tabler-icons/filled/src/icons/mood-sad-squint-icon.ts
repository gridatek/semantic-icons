import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siMoodSadSquintIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M2 12a10 10 0 1 1 20 0a10 10 0 1 1 -20 0m11.786 4.75a1 1 0 0 0 1.428 -1.4a4.5 4.5 0 0 0 -6.428 0a1 1 0 0 0 1.428 1.4a2.5 2.5 0 0 1 3.572 0zm-5.993 -5.957a1 1 0 0 0 1.414 1.414l1.5 -1.5a1 1 0 0 0 0 -1.414l-1.5 -1.5a1 1 0 0 0 -1.414 1.414l.793 .793l-.793 .793zm7 1.414a1 1 0 0 0 1.414 -1.414l-.793 -.793l.793 -.793a1 1 0 0 0 -1.414 -1.414l-1.5 1.5a1 1 0 0 0 0 1.414l1.5 1.5z"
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
export class SiMoodSadSquintIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
