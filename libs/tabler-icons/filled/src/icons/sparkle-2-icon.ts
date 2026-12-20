import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siSparkle2Icon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M11.997 2a1.909 1.909 0 0 1 1.782 1.221l1.65 4.29a1.85 1.85 0 0 0 1.059 1.06l4.289 1.649a1.906 1.906 0 0 1 0 3.56l-4.29 1.65a1.84 1.84 0 0 0 -1.058 1.057l-1.649 4.29a1.906 1.906 0 0 1 -3.56 0l-1.65 -4.29a1.84 1.84 0 0 0 -1.057 -1.058l-4.29 -1.649a1.906 1.906 0 0 1 0 -3.56l4.29 -1.65a1.84 1.84 0 0 0 1.058 -1.057l1.651 -4.293a1.91 1.91 0 0 1 1.775 -1.22z"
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
export class SiSparkle2Icon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
