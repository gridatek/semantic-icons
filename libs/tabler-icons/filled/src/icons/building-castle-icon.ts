import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siBuildingCastleIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M14 19v-2a2 2 0 0 0 -4 0v2a2 2 0 0 1 -2 2h-4a2 2 0 0 1 -2 -2v-7h20v7a2 2 0 0 1 -2 2h-4a2 2 0 0 1 -2 -2zm-12 -9v-5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v2h1v-2a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v2h1v-2a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v5h-20z"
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
export class SiBuildingCastleIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
