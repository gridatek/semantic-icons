import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siPuzzle2Icon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M3 6a3 3 0 0 1 3 -3h5v3.05a2.499 2.499 0 0 0 0 4.9v.05h-.5a1.5 1.5 0 0 0 -1.5 1.5a.5 .5 0 0 1 -1 0a1.5 1.5 0 0 0 -1.5 -1.5h-3.5v-5zm8 7v.5a1.5 1.5 0 0 0 1.5 1.5a.5 .5 0 0 1 0 1a1.5 1.5 0 0 0 -1.5 1.5v3.5h-5a3 3 0 0 1 -3 -3v-5h3.05a2.499 2.499 0 0 0 4.9 0h.05zm2 -2.5a1.5 1.5 0 0 0 -1.5 -1.5a.5 .5 0 0 1 0 -1a1.5 1.5 0 0 0 1.5 -1.5v-3.5h5a3 3 0 0 1 3 3v5h-3.05a2.499 2.499 0 0 0 -4.9 0h-.05v-.5zm8 2.5v5a3 3 0 0 1 -3 3h-5v-3.05a2.499 2.499 0 0 0 0 -4.9v-.05h.5a1.5 1.5 0 0 0 1.5 -1.5a.5 .5 0 0 1 1 0a1.5 1.5 0 0 0 1.5 1.5h3.5z"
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
export class SiPuzzle2Icon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
