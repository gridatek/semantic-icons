import {
  ChangeDetectionStrategy,
  Component,
  input,
  resource,
} from '@angular/core';

import { BundledLanguage, codeToHtml } from 'shiki';

import { SafeHtmlPipe } from './safe-html.pipe';

@Component({
  selector: 'app-code-highlighter',
  imports: [SafeHtmlPipe],
  template: `
    @if (highlighted.value(); as html) {
      <div
        class="text-xs overflow-x-auto rounded-md [&_pre]:p-3"
        [innerHTML]="html | safeHtml"
      ></div>
    } @else {
      <pre
        class="text-xs overflow-x-auto rounded-md p-3 bg-gray-100"
      ><code>{{ code() }}</code></pre>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CodeHighlighter {
  readonly code = input.required<string>();
  readonly language = input<BundledLanguage>('html');

  protected readonly highlighted = resource({
    params: () => ({ code: this.code(), lang: this.language() }),
    loader: ({ params }) =>
      codeToHtml(params.code, { lang: params.lang, theme: 'github-light' }),
  });
}
