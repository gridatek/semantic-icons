import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siTrFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#e30a17" d="M0 0h640v480H0z" />
    <svg:circle cx="256" cy="240" r="120" fill="#fff" />
    <svg:circle cx="286" cy="240" r="96" fill="#e30a17" />
    <svg:path fill="#fff" d="m350 240 108.5-35.3-67 92.4V182.9l67 92.4z" />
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
export class SiTrFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
