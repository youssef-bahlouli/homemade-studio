import {
  Component,
  DestroyRef,
  ElementRef,
  afterRenderEffect,
  computed,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { DOC_IDS, docPlainText, fold, isDocId } from '../data/docs';
import { I18n } from '../i18n/i18n';
import { NotFound } from './not-found';

@Component({
  imports: [RouterLink, NotFound],
  host: { '(document:keydown)': 'onKey($event)' },
  template: `
    @if (page(); as p) {
      <div class="layout">
        <article>
          <h1>
            <bdi>{{ p.title }}</bdi>
          </h1>
          <p class="intro">{{ p.intro }}</p>
          @for (s of p.sections; track s) {
            <section [id]="s.id">
              <h2>{{ s.title }}</h2>
              @for (b of s.blocks; track $index) {
                @switch (b.kind) {
                  @case ('text') {
                    <p>{{ b.text }}</p>
                  }
                  @case ('note') {
                    <p class="note">{{ b.text }}</p>
                  }
                  @case ('steps') {
                    <ol>
                      @for (item of b.items; track item) {
                        <li>{{ item }}</li>
                      }
                    </ol>
                  }
                  @case ('list') {
                    <ul>
                      @for (item of b.items; track item) {
                        <li>{{ item }}</li>
                      }
                    </ul>
                  }
                }
              }
            </section>
          }
          <nav class="next" [attr.aria-label]="t().docs.more">
            @if (previous(); as d) {
              <a class="link" [routerLink]="['/docs', d]"
                >{{ t().docs.previous }} <bdi>{{ t().docText[d].title }}</bdi></a
              >
            }
            @if (next(); as d) {
              <a class="link" [routerLink]="['/docs', d]"
                >{{ t().docs.next }} <bdi>{{ t().docText[d].title }}</bdi></a
              >
            }
          </nav>
        </article>

        <aside>
          <div class="search">
            <input
              #box
              type="search"
              [placeholder]="t().docs.search"
              [attr.aria-label]="t().docs.searchLabel"
              autocomplete="off"
              [value]="query()"
              (input)="query.set(box.value)"
              (keydown.escape)="query.set('')"
            />
            <kbd aria-hidden="true">Ctrl K</kbd>
          </div>
          @if (query().trim()) {
            <h2 aria-live="polite">{{ results().length ? t().docs.results : t().docs.none }}</h2>
            <ul>
              @for (d of results(); track d) {
                <li>
                  <a [routerLink]="['/docs', d]" (click)="query.set('')"
                    ><bdi>{{ t().docText[d].title }}</bdi></a
                  >
                </li>
              }
            </ul>
          } @else {
            <h2>{{ t().docs.onThisPage }}</h2>
            <ul class="toc">
              @for (s of p.sections; track s) {
                <li>
                  <a [routerLink]="[]" [fragment]="s.id" [class.on]="s.id === reading()">{{
                    s.title
                  }}</a>
                </li>
              }
            </ul>
          }
        </aside>
      </div>
    } @else {
      <app-not-found />
    }
  `,
  styles: `
    .layout {
      display: grid;
      grid-template-columns: minmax(0, 660px) 230px;
      justify-content: space-between;
      gap: 56px;
    }
    h1 {
      font-size: 2rem;
    }
    .intro {
      margin-top: 16px;
      font-size: 1.0625rem;
    }
    section {
      padding-top: 40px;
    }
    article h2 {
      margin-bottom: 12px;
    }
    article p + p,
    article ol + p,
    article ul + p,
    article p + ol {
      margin-top: 16px;
    }
    li {
      color: var(--text-2);
    }
    article ol,
    article ul {
      padding-inline-start: 24px;
    }
    article ol {
      list-style: decimal;
    }
    article ul {
      list-style: square;
    }
    article li {
      margin-bottom: 8px;
      padding-inline-start: 8px;
    }
    article li::marker {
      color: var(--yellow);
      font-family: var(--mono);
      font-size: 0.9375rem;
    }
    .note {
      padding: 14px 16px;
      border: 1px solid var(--line);
      background: var(--surface);
      color: var(--text);
      font-size: 0.9375rem;
    }
    .next {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 12px 24px;
      margin-top: 56px;
    }
    aside {
      position: sticky;
      top: 72px;
      align-self: start;
    }
    .search {
      position: relative;
    }
    input {
      width: 100%;
      min-height: 44px;
      padding-block: 0;
      padding-inline: 14px 70px;
      border: 1px solid var(--line-strong);
      border-radius: 0;
      background: var(--surface);
      font: 400 0.9375rem/1 var(--mono);
    }
    input::placeholder {
      color: var(--text-3);
      opacity: 1;
    }
    kbd {
      position: absolute;
      top: 13px;
      inset-inline-end: 14px;
      color: var(--text-3);
      font: 400 0.8125rem/18px var(--mono);
      pointer-events: none;
    }
    aside h2 {
      margin: 24px 0 8px;
      color: var(--text-3);
      font: 500 0.8125rem/1.4 var(--sans);
    }
    aside a {
      display: block;
      padding: 5px 0;
      color: var(--text-2);
      font: 400 0.9375rem/1.4 var(--mono);
      text-decoration: none;
    }
    aside a:hover,
    aside a.on {
      color: var(--text);
    }
    aside a.on {
      text-decoration: underline;
      text-decoration-color: var(--yellow);
      text-decoration-thickness: 2px;
      text-underline-offset: 6px;
    }
    @media (max-width: 1120px) {
      .layout {
        grid-template-columns: minmax(0, 660px);
        gap: 32px;
      }
      aside {
        position: static;
        order: -1;
      }
      .toc,
      aside h2:has(+ .toc) {
        display: none;
      }
    }
    @media (max-width: 860px) {
      kbd {
        display: none;
      }
    }
  `,
})
export class Docs {
  readonly id = input.required<string>();

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly box = viewChild<ElementRef<HTMLInputElement>>('box');

  protected readonly t = inject(I18n).t;
  protected readonly query = signal('');
  protected readonly reading = signal('');
  protected readonly page = computed(() => {
    const id = this.id();
    return isDocId(id) ? this.t().docText[id] : undefined;
  });
  private readonly position = computed(() => DOC_IDS.findIndex((id) => id === this.id()));
  protected readonly previous = computed(() => DOC_IDS[this.position() - 1]);
  protected readonly next = computed(() => DOC_IDS[this.position() + 1]);
  private readonly index = computed(() =>
    DOC_IDS.map((id) => ({ id, text: docPlainText(this.t().docText[id], id) })),
  );
  protected readonly results = computed(() => {
    const words = fold(this.query()).split(/\s+/).filter(Boolean);
    return this.index()
      .filter((entry) => words.every((w) => entry.text.includes(w)))
      .map((entry) => entry.id);
  });

  constructor() {
    let observer: IntersectionObserver | undefined;
    afterRenderEffect(() => {
      const page = this.page();
      observer?.disconnect();
      if (!page) return;
      this.reading.set(page.sections[0].id);
      observer = new IntersectionObserver(
        (entries) => {
          const top = entries.find((e) => e.isIntersecting);
          if (top) this.reading.set(top.target.id);
        },
        { rootMargin: '-10% 0px -70%' },
      );
      this.host.nativeElement
        .querySelectorAll('article section')
        .forEach((s) => observer!.observe(s));
    });
    inject(DestroyRef).onDestroy(() => observer?.disconnect());
  }

  protected onKey(event: KeyboardEvent) {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.box()?.nativeElement.focus();
    }
  }
}
