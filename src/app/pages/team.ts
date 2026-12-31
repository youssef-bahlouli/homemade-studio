import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { STUDIO } from '../data/studio';
import { I18n } from '../i18n/i18n';

@Component({
  imports: [RouterLink],
  template: `
    <h1>{{ t().team.title }}</h1>
    <p class="lead">{{ t().team.lead }}</p>

    <section class="row">
      <h2>{{ t().team.leadTitle }}</h2>
      <div>
        <p class="name">
          <bdi>{{ studio.lead }}</bdi>
        </p>
        <p>{{ t().team.leadText }}</p>
      </div>
    </section>

    <section class="row">
      <h2>{{ t().team.membersTitle }}</h2>
      <div>
        @for (member of studio.members; track member) {
          <p class="name">
            <bdi>{{ member }}</bdi>
          </p>
        }
      </div>
    </section>

    <section class="row">
      <h2>{{ t().team.doTitle }}</h2>
      <div class="pairs">
        @for (item of t().team.do; track item) {
          <div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.text }}</p>
          </div>
        }
      </div>
    </section>

    <section class="row">
      <h2>{{ t().team.valueTitle }}</h2>
      <div>
        <p>{{ t().team.value }}</p>
        <div class="actions">
          <a class="btn" routerLink="/work-with-us">{{ t().home.workWithUs }}</a>
        </div>
      </div>
    </section>
  `,
  styles: `
    h1 {
      max-width: 22ch;
    }
    .name {
      margin-bottom: 8px;
      color: var(--text);
      font: 500 1.5rem/1.3 var(--mono);
    }
    .row p {
      max-width: 62ch;
    }
  `,
})
export class Team {
  protected readonly t = inject(I18n).t;
  protected readonly studio = STUDIO;
}
