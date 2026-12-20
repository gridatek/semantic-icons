import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siMovieIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M3 6a3 3 0 0 1 3 -3h1v4h-4v-1zm4 3v2h-4v-2h4zm0 4v2h-4v-2h4zm0 4v4h-1a3 3 0 0 1 -3 -3v-1h4zm2 -14h6v8h-6v-8zm6 10v8h-6v-8h6zm2 -10h1a3 3 0 0 1 3 3v1h-4v-4zm4 6v2h-4v-2h4zm0 4v2h-4v-2h4zm0 4v1a3 3 0 0 1 -3 3h-1v-4h4z"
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
export class SiMovieIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
