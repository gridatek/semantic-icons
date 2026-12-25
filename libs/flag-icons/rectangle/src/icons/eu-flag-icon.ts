import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siEuFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#039" d="M0 0h640v480H0z" />
    <svg:path
      fill="#fc0"
      d="m320 53.3 6 18.5h19.4L329.7 83l6 18.5L320 90.2l-15.7 11.4 6-18.5-15.7-11.3H314zm80 21.5 6 18.4h19.4l-15.7 11.4 6 18.4-15.7-11.4-15.7 11.4 6-18.4-15.7-11.4H394zm58.6 58.5 6 18.5h19.3L468.3 163l6 18.5-15.7-11.4-15.7 11.4 6-18.5-15.7-11.3h19.4zm21.4 80 6 18.5h19.4L489.7 243l6 18.5-15.7-11.4-15.7 11.4 6-18.5-15.7-11.3H474zm-21.4 80 6 18.5h19.3L468.3 323l6 18.5-15.7-11.4-15.7 11.4 6-18.5-15.7-11.3h19.4zM400 352l6 18.4h19.4l-15.7 11.4 6 18.4-15.7-11.4-15.7 11.4 6-18.4-15.7-11.4H394zm-80 21.4 6 18.5h19.4L329.7 403l6 18.5-15.7-11.4-15.7 11.4 6-18.5-15.7-11.3H314zM240 352l6 18.4h19.4l-15.7 11.4 6 18.4-15.7-11.4-15.7 11.4 6-18.4-15.7-11.4H234zm-58.6-58.6 6 18.5h19.4L191.1 323l6 18.5-15.7-11.4-15.6 11.4 6-18.5-15.7-11.3h19.3zm-21.4-80 6 18.5h19.4L169.7 243l6 18.5-15.7-11.4-15.7 11.4 6-18.5-15.7-11.3H154zm21.4-80 6 18.5h19.4L191.1 163l6 18.5-15.7-11.4-15.6 11.4 6-18.5-15.7-11.3h19.3zM240 74.8l6 18.4h19.4l-15.7 11.4 6 18.4-15.7-11.4-15.7 11.4 6-18.4-15.7-11.4H234z"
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
export class SiEuFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
