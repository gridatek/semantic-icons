import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siNatoFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#004990" d="M0 0h512v512H0z" />
    <svg:path
      fill="#fff"
      d="M401.4 258.5v-5.7h145v5.7zm-435.2 0v-5.7h145v5.7zm287.3 142.2h5.7v59.8h-5.7zm0-349.8h5.7v59.7h-5.7zm130.2 204.6H256.2l23-24-20.1-90.4c0-1 .9-1 .9 0l26.9 84.6zM353 238.2a99 99 0 0 0-79.6-80.7l3 7.6a93 93 0 0 1 70 71.2zm-96.8 144.1V255.5l23 22.1 91-19.3s1 1 0 1L285 286.2zm16.3-29.8a98 98 0 0 0 80.5-79.7l-7.7 2.9a91 91 0 0 1-70 69.2zm-143.9-97h127.6l-23 23 20 90.4c0 1-.9 1-.9 0l-26.8-84.6zm30.7 16.3a99 99 0 0 0 79.6 80.7L236 345a93 93 0 0 1-70-71.2zm96.9-144.1v127.8l-23-23.1-91.1 19.2s-1-1 0-1l85.3-26.9zm-16.3 29.8a98 98 0 0 0-80.6 79.7l7.7-2.9a91 91 0 0 1 70-69.2z"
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
export class SiNatoFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 512 512');
}
