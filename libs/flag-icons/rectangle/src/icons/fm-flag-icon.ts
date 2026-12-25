import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siFmFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#6797d6" d="M0 0h640v480H0z" />
    <svg:path
      fill="#fff"
      d="m320 48 28.2 86.8-73.8-53.6h91.3l-74 53.6zm192 192-86.8 28.2 53.6-73.8v91.2l-53.6-73.8zM320 432l-28.2-86.8 73.8 53.6h-91.2l73.8-53.6zM128 240l86.8-28.2-53.6 73.8v-91.3l53.6 74z"
    />
  `,
  host: {
    '[attr.aria-hidden]': 'ariaHidden()',
    '[attr.xmlns]': 'xmlns',
    '[attr.viewBox]': 'viewBox()',
  },
  styles: ``,
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiFmFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
