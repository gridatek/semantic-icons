import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siCfFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#003082" d="M0 0h512v512H0z" />
    <svg:path fill="#fff" d="M0 128h512v384H0z" />
    <svg:path fill="#289728" d="M0 256h512v256H0z" />
    <svg:path fill="#ffce00" d="M0 384h512v128H0z" />
    <svg:path fill="#d21034" d="M213.3 0h85.4v512h-85.4z" />
    <svg:path
      fill="#ffce00"
      d="m85.3 11.9 32.8 100.9-85.8-62.4h106l-85.8 62.4z"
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
export class SiCfFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 512 512');
}
