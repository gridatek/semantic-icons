import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siBallTennisIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M4.543 18.663a9.996 9.996 0 0 1 0 -13.326l.789 .707a8 8 0 0 1 0 11.912l-.789 .707zm13.431 1.357a9.989 9.989 0 0 1 -11.948 0l.642 -.576a10 10 0 0 0 0 -14.888l-.642 -.576a9.989 9.989 0 0 1 11.948 0l-.642 .576a10 10 0 0 0 0 14.888l.642 .576zm1.483 -14.683a9.996 9.996 0 0 1 0 13.326l-.789 -.707a8 8 0 0 1 0 -11.912l.789 -.707z"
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
export class SiBallTennisIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
