import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { downloadsFor } from '../data/downloads';
import { Shot, projectById } from '../data/projects';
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
      <div class="hero">
        <div>
          <img class="icon" [src]="p.icon" alt="" width="64" height="64" />
          <h1>
            <bdi>{{ p.name }}</bdi>
            @if (p.nativeName) {
              <span lang="ar">{{ p.nativeName }}</span>
            }
          </h1>
          <p class="lead">{{ words.description }}</p>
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
        <div class="shots">
          @for (s of p.shots; track s.src; let i = $index) {
            <img [src]="image(s)" [alt]="words.shots[i]" [width]="s.width" [height]="s.height" />
          }
        </div>
      </div>

      <section class="row">
        <h2>{{ labels.glance }}</h2>
        <dl>
          <div>
            <dt>{{ labels.price }}</dt>
            <dd>
              {{ t().pricing[p.pricing] }}
              @if (words.priceNote) {
                <small>{{ words.priceNote }}</small>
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
    } @else {
      <app-not-found />
    }
  `,
  styles: `
    .hero {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      gap: 48px;
      align-items: center;
    }
    .icon {
      margin-bottom: 24px;
    }
    h1 span {
      color: var(--text-3);
    }
    .shots {
      display: flex;
      justify-content: center;
      gap: 20px;
      padding: 40px 24px;
      background: var(--surface);
    }
    .shots img {
      width: min(220px, 48%);
      height: auto;
      border-radius: 16px;
      object-fit: contain;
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
    @media (max-width: 1080px) {
      .hero {
        grid-template-columns: minmax(0, 1fr);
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

  protected image(shot: Shot) {
    return (this.i18n.rtl() && shot.arabic) || shot.src;
  }
}
