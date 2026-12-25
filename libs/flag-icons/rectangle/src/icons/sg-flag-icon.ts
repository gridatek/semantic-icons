import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siSgFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#fff" d="M0 0h640v480H0z" />
    <svg:path fill="#ed2939" d="M0 0h640v240H0z" />
    <svg:path
      fill="#fff"
      d="M160.3 32a88.3 88.3 0 1 0 0 176 96.7 96.7 0 0 1 0-176m40.1 14.3L213.9 88l-35.4-25.7h43.8L186.9 88zm48.2 35L262 123l-35.4-25.8h43.8L235 123zM230.2 138l13.5 41.6-35.4-25.7h43.8l-35.4 25.7z"
    />
    <svg:path
      fill="#fff"
      d="m170.6 138 13.5 41.6-35.4-25.7h43.8L157 179.6zm-18.4-56.7 13.5 41.7-35.4-25.8h43.8L138.7 123z"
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
export class SiSgFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
