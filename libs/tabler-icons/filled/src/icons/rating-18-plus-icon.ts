import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siRating18PlusIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M12 22a10 10 0 1 1 0 -20a10 10 0 1 1 0 20m-3 -11.5a2.497 2.497 0 0 0 .5 1.5a2.497 2.497 0 1 0 4.5 1.5a2.497 2.497 0 0 0 -.5 -1.5a2.497 2.497 0 1 0 -4.5 -1.5m2.5 .5a.5 .5 0 1 1 0 -1a.5 .5 0 1 1 0 1m0 3a.5 .5 0 1 1 0 -1a.5 .5 0 1 1 0 1m-5.5 -5v6a1 1 0 0 0 2 0v-6a1 1 0 0 0 -2 0zm12.5 2h-.5v-.5a1 1 0 0 0 -2 0v.5h-.5a1 1 0 0 0 0 2h.5v.5a1 1 0 0 0 2 0v-.5h.5a1 1 0 0 0 0 -2z"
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
export class SiRating18PlusIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
