import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siTfFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#002395" d="M0 0h512v512H0z" />
    <svg:path fill="#fff" d="M0 0h256v256H0z" />
    <svg:path fill="#002395" d="M0 0h84.2v252.6H0z" />
    <svg:path fill="#ed2939" d="M168.4 0h84.2v252.6h-84.2z" />
    <svg:g fill="#fff">
      <svg:path
        d="m343 273 5.9 15.4h27.4V379l-8.5 12 16.2 39 16.2-39.3-8.5-12v-63h17l5.8-15.4h-22.8v-12H419l6-15.3zm-40.3 34.2 8.6 6.4-3.2 10.1 8.5-6.2 8.4 6.2-3.2-10.1 8.6-6.4h-10.6l-3.2-10.2-3.3 10.2Zm134.9 0 8.6 6.4-3.2 10.1 8.4-6.2 8.5 6.2-3.2-10.1 8.5-6.4h-10.5l-3.3-10.2-3.2 10.2zm-93.8 119-3.2 10.1 8.4-6.2 8.5 6.2-3.3-10.1 8.6-6.4h-10.6l-3.2-10.2-3.2 10.2h-10.6zm70 0-3.2 10.1 8.4-6.2 8.4 6.2-3.2-10.1 8.6-6.4h-10.6l-3.2-10.2-3.2 10.2h-10.6zm-35 35.9-3.2 10.1 8.4-6.2 8.5 6.2-3.3-10.1 8.6-6.4h-10.6l-3.2-10.2-3.2 10.2h-10.6z"
      />
      <svg:path
        d="M340.5 380.6h23.9l3.4 10.2h20.5l-25.6-66.5h-20.5l-25.6 66.5H337zm3.4-15.4 8.5-25.6 8.6 25.6z"
      />
      <svg:path
        d="M403.6 380.6h24l3.3 10.2h20.5l-25.6-66.5h-20.5l-25.6 66.5h20.5zm3.4-15.4 8.6-25.6 8.5 25.6z"
      />
    </svg:g>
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
export class SiTfFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 512 512');
}
