import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siPt30FlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#263e78" d="M0 0h512v512H0z" />
    <svg:path fill="gold" d="M170.7 0h170.6v512H170.7z" />
    <svg:path
      fill="#da291c"
      d="m256 204.8 51.2-51.2H204.8m0 204.8h102.4L256 307.2m51.2-51.2 51.2 51.2V204.8m-204.8 0v102.4l51.2-51.2m-25.6 25.6h153.6v-51.2H179.2m51.2-51.2v153.6h51.2V179.2"
    />
    <svg:path
      stroke="#fff"
      stroke-width="17.1"
      d="M256 179.2v153.6m76.8-76.8H179.2"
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
export class SiPt30FlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 512 512');
}
