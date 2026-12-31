import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { downloadsFor } from '../data/downloads';
import { Pricing, Shot, projectById } from '../data/projects';
import { STUDIO } from '../data/studio';
import { I18n } from '../i18n/i18n';
import { FileList } from '../ui/file-list';
import { NotFound } from './not-found';

@Component({
  imports: [RouterLink, FileList, NotFound],
  template: `
    @if (project(); as p) {
      @let words = t().projectText[p.id];
      @let labels = t().project;
      <header class="hero">
        <img class="icon" [src]="p.icon" alt="" width="128" height="128" />
        <div>
          <h1>
            <bdi>{{ p.name }}</bdi>
            @if (p.nativeName) {
              <span lang="ar">{{ p.nativeName }}</span>
            }
          </h1>
          <p class="tagline">{{ words.tagline }}</p>
          <div class="actions">
            @if (p.pricing === 'license') {
              <a class="btn" [href]="licenseMail()">{{ labels.askLicense }}</a>
            } @else if (files().length) {
              <a class="btn" [routerLink]="[]" fragment="download">{{ labels.download }}</a>
            } @else {
              <span class="soon">{{ labels.soon }}</span>
            }
            <a class="btn quiet" [routerLink]="['/docs', p.id]">{{ labels.guide }}</a>
          </div>
        </div>
      </header>

      <div class="gallery" role="region" tabindex="0" [attr.aria-label]="labels.gallery">
        @for (s of p.shots; track s.src; let i = $index) {
          <figure>
            <img [src]="image(s)" alt="" [width]="s.width" [height]="s.height" />
            <figcaption>{{ words.shots[i] }}</figcaption>
          </figure>
        }
      </div>

      <section class="row">
        <h2>{{ labels.about }}</h2>
        <div class="about">
          <p class="first">{{ words.description }}</p>
          @for (paragraph of words.about; track paragraph) {
            <p>{{ paragraph }}</p>
          }
        </div>
      </section>

      <section class="row">
        <h2>{{ labels.glance }}</h2>
        <dl>
          <div>
            <dt>{{ labels.price }}</dt>
            <dd>
              {{ t().pricing[p.pricing] }}
              @if (priceNote(p.pricing, words.priceNote); as priceNote) {
                <small>{{ priceNote }}</small>
              }
            </dd>
          </div>
          <div>
            <dt>{{ labels.connection }}</dt>
            <dd>
              {{ t().connection[p.connection] }}<small>{{ words.connectionNote }}</small>
            </dd>
          </div>
          <div>
            <dt>{{ labels.runsOn }}</dt>
            <dd>{{ i18n.names(p.runsOn) }}</dd>
          </div>
          <div>
            <dt>{{ labels.languages }}</dt>
            <dd>{{ i18n.names(p.languages) }}</dd>
          </div>
          <div>
            <dt>{{ labels.version }}</dt>
            <dd>{{ p.version }}</dd>
          </div>
        </dl>
      </section>

      <section class="row">
        <h2>{{ labels.does }}</h2>
        <div class="pairs">
          @for (f of words.features; track f) {
            <div>
              <h3>{{ f.title }}</h3>
              <p>{{ f.text }}</p>
            </div>
          }
        </div>
      </section>

      @if (files().length) {
        <section class="row" id="download">
          <h2>{{ labels.download }}</h2>
          <app-file-list [projectId]="p.id" />
        </section>
      }

      @if (p.id !== 'kotlib') {
        <section class="row">
          <h2>{{ labels.custom.title }}</h2>
          <div class="about">
            <p>{{ labels.custom.text }}</p>
            <div>
              <a class="btn quiet" routerLink="/work-with-us">{{ labels.custom.action }}</a>
            </div>
          </div>
        </section>
      }
    } @else {
      <app-not-found />
    }
  `,
  styles: `
    .hero {
      display: flex;
      align-items: center;
      gap: 32px;
    }
    .icon {
      flex: none;
      width: 128px;
      height: 128px;
    }
    h1 span {
      margin-inline-start: 0.35em;
      color: var(--text-3);
    }
    .tagline {
      margin-top: 12px;
      font-size: 1.125rem;
    }
    .gallery {
      display: flex;
      gap: 32px;
      margin-top: 48px;
      padding: 40px 32px 28px;
      overflow-x: auto;
      scroll-snap-type: x proximity;
      scroll-padding-inline: 32px;
      background: var(--surface);
      scrollbar-color: var(--line-strong) transparent;
    }
    figure {
      flex: 0 0 240px;
      margin: 0;
      scroll-snap-align: start;
    }
    figure img {
      width: 240px;
      border-radius: 18px;
    }
    figcaption {
      margin-top: 16px;
      color: var(--text-2);
      font-size: 0.9375rem;
      line-height: 1.5;
    }
    .about {
      display: grid;
      gap: 16px;
      max-width: 66ch;
    }
    .about .first {
      color: var(--text);
      font-size: 1.125rem;
    }
    .soon {
      display: inline-flex;
      align-items: center;
      min-height: 44px;
      padding-inline-end: 12px;
      color: var(--yellow);
      font-family: var(--mono);
      font-size: 0.9375rem;
    }
    dl {
      margin: 0;
    }
    dl div {
      display: grid;
      grid-template-columns: 140px minmax(0, 1fr);
      gap: 16px;
      padding: 12px 0;
      border-bottom: 1px solid var(--line);
    }
    dl div:first-child {
      padding-top: 0;
    }
    dt {
      color: var(--text-3);
    }
    dd {
      margin: 0;
    }
    small {
      display: block;
      color: var(--text-3);
      font-size: 0.875rem;
    }
    @media (max-width: 640px) {
      .hero {
        flex-direction: column;
        align-items: flex-start;
        gap: 24px;
      }
      .icon {
        width: 96px;
        height: 96px;
      }
      .gallery {
        gap: 20px;
        padding: 24px 20px 20px;
        scroll-padding-inline: 20px;
      }
    }
    @media (max-width: 480px) {
      dl div {
        grid-template-columns: 100px minmax(0, 1fr);
      }
    }
  `,
})
export class ProjectPage {
  readonly id = input.required<string>();

  protected readonly i18n = inject(I18n);
  protected readonly t = this.i18n.t;
  protected readonly project = computed(() => projectById(this.id()));
  protected readonly files = computed(() => downloadsFor(this.id()));
  protected readonly licenseMail = computed(
    () =>
      `mailto:${STUDIO.email}?subject=${encodeURIComponent(`${this.t().project.licenseSubject} ${this.project()?.name}`)}`,
  );

  protected priceNote(pricing: Pricing, own?: string) {
    const labels = this.t().project;
    if (pricing === 'free') return labels.freeNote;
    return own ?? (pricing === 'license' ? labels.paidNote : undefined);
  }

  protected image(shot: Shot) {
    return (this.i18n.rtl() && shot.arabic) || shot.src;
  }
}
