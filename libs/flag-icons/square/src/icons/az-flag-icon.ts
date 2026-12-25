import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siAzFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#00b9e4" d="M0 0h512v512H0z" />
    <svg:path fill="#ed2939" d="M0 170.7h512V512H0z" />
    <svg:path fill="#3f9c35" d="M0 341.3h512V512H0z" />
    <svg:circle cx="230.4" cy="256" r="76.8" fill="#fff" />
    <svg:circle cx="247.5" cy="256" r="64" fill="#ed2939" />
    <svg:path
      fill="#fff"
      d="m315.7 213.3 9.4 20.2 20.8-7.7-7.6 20.9 20.1 9.3-20.1 9.3 7.6 20.9-20.8-7.7-9.4 20.2-9.3-20.2-20.8 7.7 7.6-20.9-20.1-9.3 20.1-9.3-7.6-20.9 20.8 7.7z"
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
export class SiAzFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 512 512');
}
