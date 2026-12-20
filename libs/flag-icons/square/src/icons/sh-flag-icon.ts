import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siShFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#012169" d="M0 0h512v512H0z" />
    <svg:path
      fill="#fff"
      d="M0 0h67.9L512 444.1V512h-67.9L0 67.9Zm444.1 0H512v67.9L67.9 512H0v-67.9Z"
    />
    <svg:path
      fill="#c8102e"
      d="M301.3 256 512 466.7V512L256 256ZM256 301.3 45.3 512H0l256-256ZM0 0l256 256h-45.3L0 45.3Zm466.7 0H512L256 256v-45.3Z"
    />
    <svg:path fill="#fff" d="M176 0v512h160V0zM0 176v160h512V176z" />
    <svg:path fill="#c8102e" d="M208 0v512h96V0zM0 208v96h512v-96z" />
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
export class SiShFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 512 512');
}
