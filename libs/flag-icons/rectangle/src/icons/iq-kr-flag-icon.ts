import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siIqKrFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#fff" d="M0 0h640v480H0z" />
    <svg:path fill="#ed2024" d="M0 0h640v160H0z" />
    <svg:path fill="#278e43" d="M0 320h640v160H0z" />
    <svg:path
      fill="#febd11"
      d="m320 120 9 61 26.6-55.6-9.4 61L388 141l-27 55.4 53.3-31-42 45.1 60-14-53.5 30.7 61.5 4.5-60.1 13.5 57.4 22.3-61.4-4.8 48.3 38.3-57.3-22.7L402 329l-48-38.5 18.4 58.9-34.6-51 .2 61.6-18-59-18 59 .2-61.7-34.6 51.1 18.4-58.9-48 38.6 34.8-50.8-57.3 22.7 48.3-38.3-61.4 4.8 57.4-22.3-60.1-13.5 61.5-4.5-53.5-30.6 60 14-42-45.2 53.3 31-27-55.4 41.8 45.3-9.4-61L311 181z"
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
export class SiIqKrFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
