import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siFootstepsIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M3 16.5a2.5 2.5 0 0 1 2.5 -2.5h2a2.5 2.5 0 0 1 2.5 2.5a3.5 3.5 0 0 1 -7 0zm11 2a2.5 2.5 0 0 1 2.5 -2.5h2a2.5 2.5 0 0 1 2.5 2.5a3.5 3.5 0 0 1 -7 0zm-5.48 -5.5h-4.04a1.964 1.964 0 0 1 -.993 -.266a1.825 1.825 0 0 1 -.739 -.814c-.744 -1.629 -.971 -4.013 -.495 -5.991c.256 -1.063 .714 -2.008 1.364 -2.696c.362 -.382 .783 -.688 1.263 -.901c.478 -.212 1.017 -.332 1.62 -.332c.603 0 1.141 .12 1.62 .332c.481 .213 .902 .519 1.263 .901c.651 .688 1.109 1.633 1.365 2.696c.476 1.978 .249 4.362 -.496 5.991a1.825 1.825 0 0 1 -.738 .814a1.964 1.964 0 0 1 -.994 .266zm11 2h-4.04a1.964 1.964 0 0 1 -.993 -.266a1.825 1.825 0 0 1 -.739 -.814c-.744 -1.629 -.971 -4.013 -.495 -5.991c.256 -1.063 .714 -2.008 1.364 -2.696c.362 -.382 .783 -.688 1.263 -.901c.478 -.212 1.017 -.332 1.62 -.332c.603 0 1.142 .12 1.62 .332c.481 .213 .902 .519 1.263 .901c.651 .688 1.109 1.633 1.365 2.696c.476 1.978 .249 4.362 -.495 5.991a1.825 1.825 0 0 1 -.739 .814a1.964 1.964 0 0 1 -.994 .266z"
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
export class SiFootstepsIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
