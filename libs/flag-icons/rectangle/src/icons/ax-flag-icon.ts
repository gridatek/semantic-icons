import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siAxFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#0053a5" d="M0 0h640v480H0z" />
    <svg:path
      fill="#ffce00"
      d="M0 169.4h187.9V0H329v169.4h311v141.2H329V480H188V310.6H0z"
    />
    <svg:path
      fill="#d21034"
      d="M0 211.8h230.2V0h56.5v211.8H640v56.4H286.7V480h-56.5V268.2H0z"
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
export class SiAxFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
