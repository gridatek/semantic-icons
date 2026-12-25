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
    <svg:path fill="#0053a5" d="M0 0h512v512H0z" />
    <svg:path
      fill="#ffce00"
      d="M0 180.7h131.5V0H282v180.7h230v150.6H282V512H131.6V331.3H0z"
    />
    <svg:path
      fill="#d21034"
      d="M0 225.9h176.7V0h60.2v225.9H512V286H236.9v226h-60.2V286.1H0z"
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

  readonly viewBox = input<string>('0 0 512 512');
}
