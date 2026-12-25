import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siZaFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#e1392d" d="M0 0h512v512H0z" />
    <svg:path fill="#000c8a" d="M0 256h512v256H0z" />
    <svg:path
      fill="#fff"
      d="M0 0h153.8l256 170.7H512v170.6H409.8L153.8 512H0V409.4L230.2 256 0 102.6z"
    />
    <svg:path fill="#ffb915" d="M0 30.8 337.9 256 0 481.2z" />
    <svg:path fill="#000001" d="M0 102.6 230.2 256 0 409.4z" />
    <svg:path
      fill="#007847"
      d="M0 0h92.3l307.2 204.8H512v102.4H399.5L92.3 512H0v-61.5L291.7 256 0 61.5z"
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
export class SiZaFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 512 512');
}
