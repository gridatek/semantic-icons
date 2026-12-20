import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siClock2Icon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M3 5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v6h-2a1 1 0 0 0 0 2h2v6a2 2 0 0 1 -2 2h-6v-2a1 1 0 0 0 -2 0v2h-6a2 2 0 0 1 -2 -2v-6h2a1 1 0 0 0 0 -2h-2v-6zm10 6.586v-4.586a1 1 0 0 0 -2 0v5a1 1 0 0 0 .293 .707l3 3a1 1 0 0 0 1.414 -1.414l-2.707 -2.707z"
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
export class SiClock2Icon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
