import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siShFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#012169" d="M0 0h640v480H0z" />
    <svg:path
      fill="#fff"
      d="M0 0h80l560 420v60h-80L0 60Zm560 0h80v60L80 480H0v-60Z"
    />
    <svg:path
      fill="#c8102e"
      d="M373.3 240 640 440v40L320 240ZM320 280 53.3 480H0l320-240ZM0 0l320 240h-53.3L0 40Zm586.7 0H640L320 240v-40Z"
    />
    <svg:path fill="#fff" d="M240 0v480h160V0zM0 160v160h640V160z" />
    <svg:path fill="#c8102e" d="M272 0v480h96V0zM0 192v96h640v-96z" />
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
export class SiShFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
