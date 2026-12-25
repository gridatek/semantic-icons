import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siKnFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#009739" d="M0 0h640L0 480z" />
    <svg:path fill="#c8102e" d="M640 0v480H0z" />
    <svg:path fill="#ffcd00" d="M0 480V354L472 0h168v126L168 480z" />
    <svg:path fill="#000001" d="M0 480v-90L520 0h120v90L120 480z" />
    <svg:path
      fill="#fff"
      d="M160.5 283.7 265 357.2l-127.8 2 102.2-76.7-37.6 122.1zM406.6 99l104.5 73.6-127.8 2 102.3-76.7L447.9 220z"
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
export class SiKnFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
