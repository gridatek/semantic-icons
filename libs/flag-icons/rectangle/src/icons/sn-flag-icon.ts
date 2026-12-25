import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siSnFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#00853f" d="M0 0h640v480H0z" />
    <svg:path fill="#fdef42" d="M213.3 0H640v480H213.3z" />
    <svg:path fill="#e31b23" d="M426.7 0H640v480H426.7z" />
    <svg:path fill="#00853f" d="m320 160 47 144.7-123-89.4h152l-123 89.4z" />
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
export class SiSnFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
