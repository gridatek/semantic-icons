import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siWandIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M21.707 6.707l-2.293 2.293l-4.414 -4.414l2.293 -2.293a1 1 0 0 1 1.414 0l3 3a1 1 0 0 1 0 1.414zm-3.707 3.707l-11.293 11.293a1 1 0 0 1 -1.414 0l-3 -3a1 1 0 0 1 0 -1.414l11.293 -11.293l4.414 4.414zm-8 -7.414a1 1 0 0 0 1 1a1 1 0 0 1 0 2a1 1 0 0 0 -1 1a1 1 0 0 1 -2 0a1 1 0 0 0 -1 -1a1 1 0 0 1 0 -2a1 1 0 0 0 1 -1a1 1 0 0 1 2 0m10 10a1 1 0 0 0 1 1a1 1 0 0 1 0 2a1 1 0 0 0 -1 1a1 1 0 0 1 -2 0a1 1 0 0 0 -1 -1a1 1 0 0 1 0 -2a1 1 0 0 0 1 -1a1 1 0 0 1 2 0"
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
export class SiWandIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
