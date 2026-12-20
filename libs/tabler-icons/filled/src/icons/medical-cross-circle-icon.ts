import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siMedicalCrossCircleIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M12 22a10 10 0 1 1 0 -20a10 10 0 1 1 0 20m1 -6v-2.277l2.004 1.145a1 1 0 0 0 .992 -1.736l-1.981 -1.132l1.981 -1.132a1 1 0 0 0 -.992 -1.736l-2.004 1.145v-2.277a1 1 0 0 0 -2 0v2.277l-2.004 -1.145a1 1 0 0 0 -.992 1.736l1.981 1.132l-1.981 1.132a1 1 0 0 0 .992 1.736l2.004 -1.145v2.277a1 1 0 0 0 2 0z"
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
export class SiMedicalCrossCircleIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
