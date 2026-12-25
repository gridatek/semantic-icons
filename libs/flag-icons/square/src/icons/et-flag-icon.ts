import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siEtFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#078930" d="M0 0h512v512H0z" />
    <svg:path fill="#fcdd09" d="M0 170.7h512V512H0z" />
    <svg:path fill="#da121a" d="M0 341.3h512V512H0z" />
    <svg:g transform="translate(256 256)scale(1.42222)">
      <svg:circle r="120" fill="#0f47af" />
      <svg:g id="et-a">
        <svg:path
          fill="#fcdd09"
          d="m0-96-4.2 13L13-29.8h-23l-2.7 8h74.2l11-8h-51z"
        />
        <svg:path stroke="#fcdd09" stroke-width="4" d="m25.9-35.6 30.5-42" />
      </svg:g>
      <svg:use
        xlink:href="#et-a"
        width="100%"
        height="100%"
        transform="rotate(72)"
      />
      <svg:use
        xlink:href="#et-a"
        width="100%"
        height="100%"
        transform="rotate(144)"
      />
      <svg:use
        xlink:href="#et-a"
        width="100%"
        height="100%"
        transform="rotate(-144)"
      />
      <svg:use
        xlink:href="#et-a"
        width="100%"
        height="100%"
        transform="rotate(-72)"
      />
    </svg:g>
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
export class SiEtFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 512 512');
}
