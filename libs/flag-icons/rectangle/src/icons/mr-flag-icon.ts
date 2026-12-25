import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siMrFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#d01c1f" d="M0 0h640v480H0z" />
    <svg:path fill="#00a95c" d="M0 96h640v288H0z" />
    <svg:path
      fill="gold"
      d="M271.8 178.6h36.7L320 144l11.5 34.6h36.7l-30.2 22 12.2 35-30.2-21.5-30.2 21.6 12.2-35zM140 160.8a182.4 150.7 0 0 0 360 0 180 175.2 0 0 1-360 0"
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
export class SiMrFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
