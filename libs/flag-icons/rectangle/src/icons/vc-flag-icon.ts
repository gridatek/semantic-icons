import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siVcFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#fcd022" d="M0 0h640v480H0z" />
    <svg:path fill="#002674" d="M0 0h160v480H0z" />
    <svg:path
      fill="#007c2e"
      d="M480 0h160v480H480zM266 155.9l45 78-45 77.9-45-78zm108 0 45 78-45 77.9-45-78zm-54 93.5 45 78-45 77.9-45-78z"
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
export class SiVcFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
