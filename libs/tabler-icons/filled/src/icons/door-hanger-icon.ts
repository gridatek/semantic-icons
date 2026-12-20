import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siDoorHangerIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M12.025 2a8.18 8.18 0 0 1 7.975 8.294v9.706a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-6.14a2 2 0 0 1 1.6 -2l8.4 -1.68v-.052c.002 -.968 -.639 -1.805 -1.581 -2.031c-.686 -.148 -1.435 .111 -1.915 .623a2 2 0 0 1 -2.44 .26l-1.714 -.973a2 2 0 0 1 -.998 -1.347c-.119 -.573 .027 -1.18 .386 -1.643c1.519 -1.908 3.849 -3.018 6.287 -3.017zm-1.025 15a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"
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
export class SiDoorHangerIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
