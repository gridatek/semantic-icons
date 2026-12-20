import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siLayoutBottombarInactiveIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M3 6a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v8h-2a1 1 0 0 0 0 2h2v2a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-2h2a1 1 0 0 0 0 -2h-2v-8zm7 8h-1a1 1 0 0 0 0 2h1a1 1 0 0 0 0 -2zm5 0h-1a1 1 0 0 0 0 2h1a1 1 0 0 0 0 -2z"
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
export class SiLayoutBottombarInactiveIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
