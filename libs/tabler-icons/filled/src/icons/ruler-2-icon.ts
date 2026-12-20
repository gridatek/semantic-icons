import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siRuler2Icon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M17.707 2.293l4 4a1 1 0 0 1 0 1.414l-14 14a1 1 0 0 1 -1.414 0l-4 -4a1 1 0 0 1 0 -1.414l1.793 -1.793l2.207 2.207a1 1 0 0 0 1.414 -1.414l-2.207 -2.207l1.586 -1.586l2.207 2.207a1 1 0 0 0 1.414 -1.414l-2.207 -2.207l1.586 -1.586l2.207 2.207a1 1 0 0 0 1.414 -1.414l-2.207 -2.207l1.586 -1.586l2.207 2.207a1 1 0 0 0 1.414 -1.414l-2.207 -2.207l1.793 -1.793a1 1 0 0 1 1.414 0z"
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
export class SiRuler2Icon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
