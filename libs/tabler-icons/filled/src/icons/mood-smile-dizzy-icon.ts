import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siMoodSmileDizzyIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M12 22a10 10 0 1 1 0 -20a10 10 0 1 1 0 20m-3.214 -6.3a4.5 4.5 0 0 0 6.428 0a1 1 0 0 0 -1.428 -1.4a2.5 2.5 0 0 1 -3.572 0a1 1 0 0 0 -1.428 1.4zm1.921 -5.407l-.293 -.293l.293 -.293a1 1 0 0 0 -1.414 -1.414l-.293 .293l-.293 -.293a1 1 0 0 0 -1.414 1.414l.293 .293l-.293 .293a1 1 0 0 0 1.414 1.414l.293 -.293l.293 .293a1 1 0 0 0 1.414 -1.414zm6 0l-.293 -.293l.293 -.293a1 1 0 0 0 -1.414 -1.414l-.293 .293l-.293 -.293a1 1 0 0 0 -1.414 1.414l.293 .293l-.293 .293a1 1 0 0 0 1.414 1.414l.293 -.293l.293 .293a1 1 0 0 0 1.414 -1.414z"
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
export class SiMoodSmileDizzyIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
