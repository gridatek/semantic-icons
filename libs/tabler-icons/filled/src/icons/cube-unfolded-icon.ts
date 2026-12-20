import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siCubeUnfoldedIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M6 16h-4a1 1 0 0 1 -1 -1v-5a1 1 0 0 1 1 -1h4v-4a1 1 0 0 1 1 -1h5a1 1 0 0 1 1 1v4h3v5h-3v-4a1 1 0 0 0 -1 -1h-5a1 1 0 0 0 -1 1v6zm5 0h-3v-5h3v4a1 1 0 0 0 1 1h5a1 1 0 0 0 1 -1v-6h4a1 1 0 0 1 1 1v5a1 1 0 0 1 -1 1h-4v4a1 1 0 0 1 -1 1h-5a1 1 0 0 1 -1 -1v-4z"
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
export class SiCubeUnfoldedIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
