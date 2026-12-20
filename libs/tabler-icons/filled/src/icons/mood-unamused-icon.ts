import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siMoodUnamusedIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M2 12a10 10 0 1 1 20 0a10 10 0 1 1 -20 0m8.649 3.064a1 1 0 0 0 .702 1.872l4 -1.5a1 1 0 0 0 -.702 -1.872l-4 1.5zm-1.543 -4.617a1 1 0 0 0 1.788 -.894c-.224 -.447 -.603 -.796 -1.078 -1.02c-.393 -.185 -.854 -.283 -1.316 -.283c-.462 0 -.923 .098 -1.316 .283c-.475 .224 -.854 .573 -1.078 1.02a1 1 0 0 0 1.788 .894c.026 -.053 .085 -.079 .141 -.105c.138 -.065 .302 -.092 .465 -.092c.163 0 .326 .027 .465 .092c.056 .026 .114 .052 .141 .105zm7 0a1 1 0 0 0 1.788 -.894c-.224 -.447 -.603 -.796 -1.078 -1.02c-.393 -.185 -.854 -.283 -1.316 -.283c-.462 0 -.924 .098 -1.316 .283c-.475 .224 -.854 .573 -1.078 1.02a1 1 0 0 0 1.788 .894c.026 -.053 .085 -.079 .141 -.105c.138 -.065 .302 -.092 .465 -.092c.163 0 .326 .027 .465 .092c.056 .026 .114 .052 .141 .105z"
    />
  `,
  host: {
    role: 'img',
    '[attr.aria-hidden]': 'ariaHidden()',
    '[attr.xmlns]': 'xmlns',
    '[attr.width]': 'width()',
    '[attr.height]': 'height()',
    '[attr.viewBox]': 'viewBox()',
    '[attr.fill]': 'fill()',
  },
  styles: ``,
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiMoodUnamusedIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
