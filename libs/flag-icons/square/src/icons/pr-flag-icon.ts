import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siPrFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#ed0000" d="M0 0h512v512H0z" />
    <svg:path fill="#fff" d="M0 102.4h512V512H0z" />
    <svg:path fill="#ed0000" d="M0 204.8h512V512H0z" />
    <svg:path fill="#fff" d="M0 307.2h512V512H0z" />
    <svg:path fill="#ed0000" d="M0 409.6h512V512H0z" />
    <svg:path fill="#0050f0" d="m0 0 443.4 256L0 512z" />
    <svg:path fill="#fff" d="M147.8 170.7 198 325 66.6 229.6H229L97.6 325z" />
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
export class SiPrFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 512 512');
}
