import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siMoodSickIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M12 22a10 10 0 1 1 0 -20a10 10 0 1 1 0 20m-4 -12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0m6 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0m-6.707 5.293a1 1 0 0 0 1.414 1.414l.42 -.42l.818 .545a1 1 0 0 0 1.11 0l.945 -.63l.945 .63a1 1 0 0 0 1.11 0l.818 -.545l.42 .42a1 1 0 0 0 1.414 -1.414l-1 -1a1 1 0 0 0 -1.262 -.125l-.945 .63l-.945 -.63a1 1 0 0 0 -1.11 0l-.945 .63l-.945 -.63a1 1 0 0 0 -1.262 .125l-1 1z"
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
export class SiMoodSickIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
