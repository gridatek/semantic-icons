import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siTowerIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M5 2h1a2 2 0 0 1 2 2v1h1v-1a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v1h1v-1a2 2 0 0 1 2 -2h1a2 2 0 0 1 2 2v4.394a3 3 0 0 1 -.504 1.665l-1.328 1.992a1 1 0 0 0 -.168 .555v7.394a2 2 0 0 1 -2 2h-2v-6a3 3 0 0 0 -6 0v6h-2a2 2 0 0 1 -2 -2v-7.394a1 1 0 0 0 -.168 -.555l-1.328 -1.992a3 3 0 0 1 -.504 -1.665v-4.394a2 2 0 0 1 2 -2zm8 20h-2v-6a1 1 0 0 1 2 0v6z"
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
export class SiTowerIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
