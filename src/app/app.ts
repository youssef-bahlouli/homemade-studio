import { Component, computed, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Meta, Title } from '@angular/platform-browser';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import { DOC_GROUPS, isDocId } from './data/docs';
import { projectById } from './data/projects';
import { STUDIO } from './data/studio';
import { I18n } from './i18n/i18n';
import { LanguageSwitch } from './ui/language-switch';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterLinkActive, RouterOutlet, LanguageSwitch],
  template: `
    <a class="skip" href="#content" (click)="skip($event)">{{ t().skip }}</a>
    <header [class.open]="open()">
      <div class="top">
        <a class="brand" routerLink="/">
          <img src="/favicon.svg" alt="" width="24" height="24" />
          <span>{{ inDocs() ? t().docsBrand : studio.name }}</span>
        </a>
        <button
          type="button"
          class="menu"
          aria-controls="nav"
          [attr.aria-expanded]="open()"
          (click)="open.set(!open())"
        >
          {{ open() ? t().close : t().menu }}
        </button>
      </div>
      <nav id="nav" [attr.aria-label]="inDocs() ? t().docsNav : t().mainNav">
        @if (inDocs()) {
          <a class="back" routerLink="/">{{ t().backToSite }}</a>
          @for (group of docGroups; track group.id) {
            <h2>{{ t().docGroups[group.id] }}</h2>
            <ul>
              @for (id of group.pages; track id) {
                <li>
                  <a
                    [routerLink]="['/docs', id]"
                    routerLinkActive="on"
                    #active="routerLinkActive"
                    ariaCurrentWhenActive="page"
                  >
                    <span class="mark" aria-hidden="true">{{
                      active.isActive ? '[-]' : '[ ]'
                    }}</span><bdi>{{ t().docText[id].title }}</bdi>
                  </a>
                </li>
              }
            </ul>
          }
        } @else {
          <ul>
            @for (item of nav; track item.path; let i = $index) {
              <li>
                <a [routerLink]="item.path" routerLinkActive="on" ariaCurrentWhenActive="page">
                  <span class="mark" aria-hidden="true">[{{ i + 1 }}]</span>{{ t().nav[item.key] }}
                </a>
              </li>
            }
          </ul>
        }
        <app-language-switch />
      </nav>
    </header>
    <div class="page">
      <main id="content" tabindex="-1"><router-outlet /></main>
      <footer>
        <span
          >© {{ year }} <bdi>{{ studio.name }}</bdi>. {{ t().tagline }}.</span
        >
        <app-language-switch />
        <a class="link" [href]="'mailto:' + studio.email">{{ studio.email }}</a>
      </footer>
    </div>
  `,
  styles: `
    .skip {
      position: fixed;
      z-index: 20;
      top: -80px;
      inset-inline-start: 16px;
      padding: 10px 16px;
      background: var(--yellow);
      color: #0c0c0c;
    }
    .skip:focus {
      top: 16px;
    }
    header {
      position: fixed;
      inset-block: 0;
      inset-inline-start: 0;
      width: var(--side);
      padding: 24px;
      overflow-y: auto;
    }
    .brand {
      display: inline-flex;
      align-items: center;
      gap: 12px;
      min-height: 32px;
      font: 700 1rem/1 var(--mono);
      text-decoration: none;
    }
    .menu {
      display: none;
    }
    nav {
      margin-top: 20px;
    }
    nav h2 {
      margin: 24px 0 8px;
      color: var(--text-3);
      font: 500 0.8125rem/1.4 var(--sans);
    }
    nav a {
      display: flex;
      gap: 10px;
      padding: 5px 0;
      color: var(--text-2);
      font: 400 0.9375rem/1.4 var(--mono);
      text-decoration: none;
    }
    nav a:hover,
    nav a.on {
      color: var(--text);
    }
    nav a.on {
      font-weight: 600;
    }
    app-language-switch {
      display: block;
      margin-top: 24px;
    }
    footer app-language-switch {
      display: none;
      margin: 0;
    }
    .mark {
      direction: ltr;
      font-family: 'JetBrains Mono Variable', monospace;
      unicode-bidi: isolate;
      color: var(--text-3);
      white-space: pre;
    }
    .on .mark {
      color: var(--yellow);
    }
    .page {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
      margin-inline-start: var(--side);
      padding-block: 72px 24px;
      padding-inline: 16px 32px;
    }
    main {
      flex: 1;
      width: 100%;
      max-width: 1120px;
      outline: none;
    }
    footer {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 8px 24px;
      max-width: 1120px;
      margin-top: 96px;
      padding-top: 24px;
      border-top: 1px solid var(--line);
      color: var(--text-3);
      font-size: 0.875rem;
    }
    @media (max-width: 860px) {
      header {
        position: sticky;
        z-index: 10;
        top: 0;
        width: auto;
        max-height: 100dvh;
        padding: 12px 20px;
        border-bottom: 1px solid var(--line);
        background: var(--bg);
      }
      .top {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      footer app-language-switch {
        display: block;
      }
      .menu {
        display: block;
        min-height: 44px;
        padding: 0 4px;
        border: 0;
        background: none;
        font: 500 0.9375rem/1 var(--mono);
        cursor: pointer;
      }
      nav {
        display: none;
        margin: 8px 0 12px;
      }
      .open nav {
        display: block;
      }
      nav a {
        padding: 11px 0;
      }
      .page {
        min-height: calc(100vh - 69px);
        margin-inline-start: 0;
        padding: 40px 20px 24px;
      }
    }
  `,
})
export class App {
  private readonly router = inject(Router);

  private readonly i18n = inject(I18n);

  protected readonly t = this.i18n.t;
  protected readonly studio = STUDIO;
  protected readonly year = new Date().getFullYear();
  protected readonly open = signal(false);
  protected readonly nav = [
    { path: '/projects', key: 'projects' },
    { path: '/downloads', key: 'downloads' },
    { path: '/docs', key: 'docs' },
    { path: '/team', key: 'team' },
    { path: '/work-with-us', key: 'work' },
  ] as const;
  protected readonly docGroups = DOC_GROUPS;

  private readonly path = toSignal(
    this.router.events.pipe(
      filter((e) => e instanceof NavigationEnd),
      map((e) => {
        this.open.set(false);
        return e.urlAfterRedirects.split(/[?#]/)[0];
      }),
    ),
    { initialValue: location.pathname },
  );
  protected readonly inDocs = computed(() => this.path().startsWith('/docs'));

  constructor() {
    const title = inject(Title);
    const meta = inject(Meta);
    effect(() => {
      title.setTitle(this.pageTitle());
      meta.updateTag({ name: 'description', content: this.t().meta });
    });
  }

  protected skip(event: Event) {
    event.preventDefault();
    document.getElementById('content')?.focus();
  }

  private pageTitle() {
    const t = this.t();
    const [page = '', id = ''] = this.path().split('/').filter(Boolean);
    const named = (name = t.notFound.title) => `${name} | ${STUDIO.name}`;

    if (!page) return `${STUDIO.name} | ${t.tagline}`;
    if (page === 'docs') return named(isDocId(id) ? t.docText[id].title : undefined);
    if (page === 'projects' && id) return named(projectById(id)?.name);
    return named(
      id
        ? undefined
        : this.nav.map((n) => (n.path === '/' + page ? t.nav[n.key] : '')).find(Boolean),
    );
  }
}
