import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siTgFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#ffce00" d="M0 0h512v512H0z" />
    <svg:path
      fill="#006a4e"
      d="M0 0h512v102.4H0zm0 204.8h512v102.4H306v-20H0zm0 204.8h512V512H0z"
    />
    <svg:path fill="#d21034" d="M0 0h307.2v307.2H0z" />
    <svg:path
      fill="#fff"
      d="m153.6 56.3 21.8 67.2h70.7L189 165.1l21.9 67.2-57.2-41.5-57.2 41.5 21.9-67.2L61 123.5h70.7z"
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
export class SiTgFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 512 512');
}
