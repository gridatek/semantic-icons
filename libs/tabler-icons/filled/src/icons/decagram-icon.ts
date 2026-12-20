import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siDecagramIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M12 21.554l-2.684 .895a1 1 0 0 1 -1.097 -.324l-1.815 -2.27l-2.72 -.906a1 1 0 0 1 -.684 -.949v-2.925l-1.809 -2.487a1 1 0 0 1 0 -1.176l1.809 -2.487v-2.925a1 1 0 0 1 .684 -.949l2.72 -.906l1.815 -2.27a1 1 0 0 1 1.097 -.324l2.684 .895l2.684 -.895a1 1 0 0 1 1.097 .324l1.815 2.27l2.72 .906a1 1 0 0 1 .684 .949v2.925l1.809 2.487a1 1 0 0 1 0 1.176l-1.809 2.487v2.925a1 1 0 0 1 -.684 .949l-2.72 .906l-1.815 2.27a1 1 0 0 1 -1.097 .324l-2.684 -.895z"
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
export class SiDecagramIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
