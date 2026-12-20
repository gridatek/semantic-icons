import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siPhotoCompareIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M8.813 11.612c.392 -.326 .787 -.372 1.187 -.132v-2.102c-.871 -.159 -1.771 .096 -2.539 .761l-.154 .14l-5.307 5.306v-9.585a4 4 0 0 1 3.8 -3.995l.2 -.005h4a1 1 0 0 1 2 0v20a1 1 0 0 1 -2 0h-4a4 4 0 0 1 -3.98 -3.603l6.687 -6.69z"
    />
    <svg:path
      d="M18 2a4 4 0 0 1 4 4v12a4 4 0 0 1 -4 4h-3a1 1 0 1 1 0 -2h3a2 2 0 0 0 2 -2v-1.586l-2.693 -2.693l-.117 -.104c-.267 -.219 -.504 -.287 -.69 -.287c-.213 0 -.493 .089 -.807 .391c-.398 .383 -1.031 .371 -1.414 -.028c-.383 -.398 -.371 -1.031 .028 -1.414c.614 -.591 1.371 -.949 2.193 -.949c.823 0 1.579 .358 2.193 .949l1.307 1.307v-7.586a2 2 0 0 0 -2 -2h-3a1 1 0 1 1 0 -2z"
    />
    <svg:path d="M15.01 7a1 1 0 1 1 0 2h-.01a1 1 0 1 1 0 -2z" />
  `,
  host: {
    role: 'img',
    '[attr.aria-hidden]': 'ariaHidden()',
    '[attr.xmlns]': 'xmlns',
    '[attr.width]': 'width()',
    '[attr.height]': 'height()',
    '[attr.viewBox]': 'viewBox()',
    '[attr.fill]': 'fill()',
  },
  styles: ``,
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiPhotoCompareIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
