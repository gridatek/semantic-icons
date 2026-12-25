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
    <svg:path fill="#c10000" d="M0 0h512v512H0z" />
    <svg:path fill="#fff" d="M0 0h213.3v256H0z" />
    <svg:path
      fill="#c10000"
      d="M76.8 38.4h59.7v59.7h59.8V158h-59.8v59.7H76.8V158H17.1V98h59.7z"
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
export class SiToFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 512 512');
}
