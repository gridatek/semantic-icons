import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siIsFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#003897" d="M0 0h512v512H0z" />
    <svg:path
      fill="#fff"
      d="M0 199.1h135.1V0H249v199.1h263V313H248.9v199H135V312.9H0z"
    />
    <svg:path
      fill="#d72828"
      d="M0 227.6h163.6V0h56.8v227.6H512v56.8H220.4V512h-56.8V284.4H0z"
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
export class SiIsFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 512 512');
}
