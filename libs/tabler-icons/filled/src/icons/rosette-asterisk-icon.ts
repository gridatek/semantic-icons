import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siRosetteAsteriskIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M4 7.2a3.2 3.2 0 0 1 3.2 -3.2h.999a1.2 1.2 0 0 0 .846 -.349l.696 -.696a3.2 3.2 0 0 1 4.538 0l.696 .696a1.198 1.198 0 0 0 .845 .349h1a3.2 3.2 0 0 1 3.2 3.2v1a1.198 1.198 0 0 0 .349 .845l.696 .696a3.2 3.2 0 0 1 0 4.538l-.696 .696a1.2 1.2 0 0 0 -.349 .846v.999a3.2 3.2 0 0 1 -3.2 3.2h-.999a1.2 1.2 0 0 0 -.846 .349l-.696 .696a3.2 3.2 0 0 1 -4.538 0l-.696 -.696a1.2 1.2 0 0 0 -.846 -.349h-.999a3.2 3.2 0 0 1 -3.2 -3.2v-.999a1.2 1.2 0 0 0 -.349 -.846l-.696 -.696a3.2 3.2 0 0 1 0 -4.538l.696 -.696a1.2 1.2 0 0 0 .349 -.846v-.999zm9 8.3v-1.631l1.445 .963a1 1 0 0 0 1.11 -1.664l-1.752 -1.168l1.752 -1.168a1 1 0 0 0 -1.11 -1.664l-1.445 .963v-1.631a1 1 0 0 0 -2 0v1.631l-1.445 -.963a1 1 0 0 0 -1.11 1.664l1.752 1.168l-1.752 1.168a1 1 0 0 0 1.11 1.664l1.445 -.963v1.631a1 1 0 0 0 2 0z"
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
export class SiRosetteAsteriskIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
