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
      d="M0 0h72.4L512 439.6V512h-72.4L0 72.4Zm439.6 0H512v72.4L72.4 512H0v-72.4Z"
    />
    <svg:path
      fill="#c8102e"
      d="M304.3 256 512 463.7V512L256 256ZM256 304.3 48.3 512H0l256-256ZM0 0l256 256h-48.3L0 48.3Zm463.7 0H512L256 256v-48.3Z"
    />
    <svg:path fill="#fff" d="M170.7 0v512h170.7V0zM0 170.7v170.7h512V170.7z" />
    <svg:path
      fill="#c8102e"
      d="M204.8 0v512h102.4V0zM0 204.8v102.4h512V204.8z"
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
export class SiShFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 512 512');
}
