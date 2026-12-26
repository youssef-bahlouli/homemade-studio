import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROJECTS } from '../data/projects';
import { I18n } from '../i18n/i18n';
import { ProjectCard } from '../ui/project-card';

@Component({
  imports: [RouterLink, ProjectCard],
  template: `
    <p class="tagline">{{ t().tagline }}</p>
    <h1>{{ t().home.title }}</h1>
    <p class="lead">{{ t().home.lead }}</p>
    <div class="actions">
      <a class="btn" routerLink="/projects">{{ t().home.seeProjects }}</a>
      <a class="btn quiet" routerLink="/work-with-us">{{ t().home.workWithUs }}</a>
    </div>

    <h2 class="sr">{{ t().projects.title }}</h2>
    <div class="shelf">
      @for (project of projects; track project.id) {
        <app-project-card [project]="project" />
      }
    </div>

    <section class="row">
      <h2>{{ t().home.howTitle }}</h2>
      <div class="pairs">
        @for (item of t().home.how; track item) {
          <div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.text }}</p>
          </div>
        }
      </div>
    </section>

    <section class="row">
      <h2>{{ t().home.askTitle }}</h2>
      <div>
        <p>{{ t().home.ask }}</p>
        <div class="actions">
          <a class="btn" routerLink="/work-with-us">{{ t().home.prepare }}</a>
        </div>
      </div>
    </section>
  `,
  styles: `
    .tagline {
      margin-bottom: 16px;
      color: var(--yellow);
      font: 500 1rem/1.5 var(--mono);
    }
    h1 {
      max-width: 20ch;
    }
    .shelf {
      margin-top: 64px;
    }
  `,
})
export class Home {
  protected readonly t = inject(I18n).t;
  protected readonly projects = PROJECTS;
}
