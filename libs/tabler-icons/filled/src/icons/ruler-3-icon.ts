import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siRuler3Icon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M19.875 7a2.117 2.117 0 0 1 1.508 .633a2.151 2.151 0 0 1 .617 1.51v5.714a2.151 2.151 0 0 1 -.617 1.51a2.117 2.117 0 0 1 -1.508 .633h-15.875a2 2 0 0 1 -2 -2v-5.857a2.151 2.151 0 0 1 .617 -1.51a2.117 2.117 0 0 1 1.508 -.633h.875v4a1 1 0 0 0 2 0v-4h1v3a1 1 0 0 0 2 0v-3h1v4a1 1 0 0 0 2 0v-4h1v3a1 1 0 0 0 2 0v-3h1v4a1 1 0 0 0 2 0v-4h.875z"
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
export class SiRuler3Icon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
