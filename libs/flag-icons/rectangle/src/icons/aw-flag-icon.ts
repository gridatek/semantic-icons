import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siAwFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#39c" d="M0 0h640v480H0z" />
    <svg:path fill="#ff0" d="M0 320h640v26.7H0zm0 53.3h640V400H0z" />
    <svg:path
      fill="#fff"
      d="M106.7 26.7 87.8 87.8l-61.1 18.9 61.1 18.8 18.9 61.2 18.8-61.2 61.2-18.8-61.2-18.9Z"
    />
    <svg:path
      fill="#c00"
      d="M106.7 44.8 121.3 92l47.2 14.6-47.2 14.6-14.6 47.2L92 121.3l-47.3-14.6L92 92Z"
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
export class SiAwFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
