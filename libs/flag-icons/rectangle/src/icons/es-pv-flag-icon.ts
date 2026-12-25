import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siEsPvFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#d52b1e" d="M0 0h640v480H0z" />
    <svg:path fill="#009b48" d="M0 0h61.4L640 434v46h-61.4L0 46z" />
    <svg:path fill="#009b48" d="M640 0v46L61.4 480H0v-46L578.6 0z" />
    <svg:path fill="#fff" d="M283.1 0H357v480h-74z" />
    <svg:path fill="#fff" d="M0 203.1h640V277H0z" />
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
export class SiEsPvFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
