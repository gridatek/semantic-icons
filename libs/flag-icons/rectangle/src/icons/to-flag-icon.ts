import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siToFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#c10000" d="M0 0h640v480H0z" />
    <svg:path fill="#fff" d="M0 0h266.7v240H0z" />
    <svg:path fill="#c10000" d="M103.3 30h60v180h-60z" />
    <svg:path fill="#c10000" d="M43.3 90h180v60h-180z" />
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
export class SiToFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
