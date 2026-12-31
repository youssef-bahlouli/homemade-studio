import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Project } from '../data/projects';
import { I18n } from '../i18n/i18n';

@Component({
  selector: 'app-project-card',
  imports: [RouterLink],
  template: `
    <a [routerLink]="['/projects', project().id]">
      <div class="art">
        <img
          class="shot"
          [src]="shot()"
          [width]="project().shots[0].width"
          [height]="project().shots[0].height"
          alt=""
          loading="lazy"
        />
      </div>
      <div class="about">
        <img [src]="project().icon" alt="" width="64" height="64" />
        <div>
          <h3>
            <bdi>{{ project().name }}</bdi>
            @if (project().nativeName; as native) {
              <span lang="ar">{{ native }}</span>
            }
          </h3>
          <p>{{ i18n.t().projectText[project().id].tagline }}</p>
          <p class="meta">{{ meta() }}</p>
        </div>
      </div>
    </a>
  `,
  styles: `
    a {
      display: block;
      text-decoration: none;
    }
    .art {
      height: 320px;
      padding: 32px 32px 0;
      overflow: hidden;
      background: var(--surface);
      transition: background-color 0.2s;
    }
    a:hover .art {
      background: var(--surface-2);
    }
    .shot {
      width: 190px;
      margin: 0 auto;
      border-radius: 14px 14px 0 0;
      transition: transform 0.25s ease-out;
    }
    a:hover .shot {
      transform: translateY(-8px);
    }
    .about {
      display: flex;
      gap: 16px;
      margin-top: 20px;
    }
    .about > img {
      flex: none;
      width: 64px;
      height: 64px;
    }
    h3 {
      display: flex;
      align-items: center;
      gap: 10px;
      margin: 0 0 4px;
      font-size: 1.0625rem;
      font-weight: 600;
    }
    h3 span {
      color: var(--text-3);
      font-weight: 400;
    }
    a:hover h3 {
      color: var(--yellow);
    }
    p {
      font-size: 0.9375rem;
      line-height: 1.5;
    }
    .meta {
      margin-top: 6px;
      color: var(--text-3);
      font-size: 0.875rem;
    }
  `,
})
export class ProjectCard {
  readonly project = input.required<Project>();
  protected readonly i18n = inject(I18n);

  protected readonly shot = computed(() => {
    const shot = this.project().shots[0];
    return (this.i18n.rtl() && shot.arabic) || shot.src;
  });
  protected readonly meta = computed(() => {
    const t = this.i18n.t();
    return (
      t.pricing[this.project().pricing] +
      t.comma +
      t.connection[this.project().connection].toLowerCase()
    );
  });
}
