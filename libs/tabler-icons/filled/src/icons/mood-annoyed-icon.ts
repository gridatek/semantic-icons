import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siMoodAnnoyedIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M12 22a10 10 0 1 1 0 -20a10 10 0 1 1 0 20m3 -7a1 1 0 0 0 0 -2c-1.245 0 -2.173 .329 -2.874 .803c-.722 .489 -1.208 1.143 -1.529 1.817a1 1 0 0 0 1.806 .86c.179 -.376 .443 -.748 .846 -1.021c.425 -.288 .996 -.459 1.751 -.459zm-7 -5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0m6 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"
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
export class SiMoodAnnoyedIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
