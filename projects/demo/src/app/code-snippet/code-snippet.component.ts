import {
  Component,
  AfterViewInit,
  ElementRef,
  Input,
  ContentChild
} from '@angular/core';
// Only the languages the demo shows: the full build has almost 200.
import hljs from 'highlight.js/lib/core';
import bash from 'highlight.js/lib/languages/bash';
import css from 'highlight.js/lib/languages/css';
import javascript from 'highlight.js/lib/languages/javascript';
import scss from 'highlight.js/lib/languages/scss';
import typescript from 'highlight.js/lib/languages/typescript';
import xml from 'highlight.js/lib/languages/xml';

hljs.registerLanguage('bash', bash);
hljs.registerLanguage('css', css);
hljs.registerLanguage('javascript', javascript);
hljs.registerLanguage('scss', scss);
hljs.registerLanguage('typescript', typescript);
hljs.registerLanguage('xml', xml);

@Component({
  standalone: false,
  selector: 'app-code-snippet',
  template: `<p class="snippet-title">{{ title }}</p>
    <ng-content></ng-content>`,
  styleUrls: ['./code-snippet.component.scss']
})
export class CodeSnippetComponent implements AfterViewInit {
  @Input() title = '';

  @ContentChild('highlight') codeBlock?: ElementRef;

  constructor() {
    hljs.configure({
      ignoreUnescapedHTML: true
    });
  }

  ngAfterViewInit(): void {
    if (this.codeBlock) {
      hljs.highlightElement(this.codeBlock.nativeElement);
    }
  }
}
