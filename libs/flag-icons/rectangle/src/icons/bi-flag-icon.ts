import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siBiFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#cf0921" d="M0 0h640v480H0z" />
    <svg:path fill="#18b637" d="m0 0 320 240L0 480zm640 0L320 240l320 240z" />
    <svg:path fill="#fff" d="M0 0h53.3L640 440v40h-53.3L0 40z" />
    <svg:path fill="#fff" d="M640 0v40L53.3 480H0v-40L586.7 0z" />
    <svg:circle cx="320" cy="240" r="136" fill="#fff" />
    <svg:path
      fill="#cf0921"
      fill-rule="evenodd"
      stroke="#18b637"
      stroke-width="3.7"
      d="m346.6 186.2-18 .3-9.4 15.4-9.3-15.4-18-.3 8.7-15.9-8.6-15.7 18-.4 9.3-15.4 9.3 15.5 18 .4-8.7 15.7zM286.1 291l-18 .3-9.4 15.3-9.3-15.3-18-.4 8.7-15.9-8.6-15.7 18-.4 9.4-15.4 9.3 15.5 18 .4-8.8 15.7zm122.4 0-18 .3-9.4 15.3-9.3-15.3-18-.4 8.8-15.9-8.8-15.7 18-.4 9.4-15.4 9.4 15.5 18 .4-8.8 15.7z"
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
export class SiBiFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
