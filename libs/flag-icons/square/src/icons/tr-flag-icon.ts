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
    <svg:path fill="#e30a17" d="M0 0h512v512H0z" />
    <svg:circle cx="212" cy="256" r="128" fill="#fff" />
    <svg:circle cx="244" cy="256" r="102.4" fill="#e30a17" />
    <svg:path
      fill="#fff"
      d="M312.2 256 428 218.4l-71.5 98.5V195.1l71.5 98.5z"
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
export class SiTrFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 512 512');
}
