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
    <svg:path fill="#002395" d="M0 0h640v480H0z" />
    <svg:path fill="#fff" d="M0 0h320v240H0z" />
    <svg:path fill="#002395" d="M0 0h105.6v236.8H0z" />
    <svg:path fill="#ed2939" d="M211.2 0h105.6v236.8H211.2z" />
    <svg:g fill="#fff">
      <svg:path
        d="m441.5 256 5.6 14.4h25.7v84.8l-8 11.2 15.2 36.8 15.2-36.8-8-11.2V296h15.9l5.5-14.4h-21.4v-11.2h25.7l5.6-14.4zm-37.7 32 8 6-3 9.5 8-5.8 7.9 5.8-3-9.5 8-6h-9.9l-3-9.6-3 9.6Zm126.5 0 8 6-3 9.5 7.9-5.8 8 5.8-3-9.5 8-6h-10l-3-9.6-3 9.6zm-88 111.6-3 9.5 7.9-5.9 8 5.9-3.1-9.5 8-6h-9.9l-3-9.6-3 9.6h-10zm65.6 0-3 9.5 7.9-5.9 8 5.9-3-9.5 8-6h-10l-3-9.6-3 9.6h-10zm-32.8 33.6-3 9.5 7.9-5.8 8 5.8-3-9.5 8-6h-10l-3-9.6-3 9.6h-10z"
      />
      <svg:path
        d="M439.2 356.8h22.4l3.2 9.6H484L460 304h-19.2l-24 62.4H436zm3.2-14.4 8-24 8 24z"
      />
      <svg:path
        d="M498.4 356.8h22.4l3.2 9.6h19.2l-24-62.4H500l-24 62.4h19.2zm3.2-14.4 8-24 8 24z"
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

  readonly viewBox = input<string>('0 0 640 480');
}
