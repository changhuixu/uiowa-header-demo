import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { InternalRoute } from '../../../projects/uiowa/uiowa-header/src/public-api';
import { childRoutes } from './page-with-tabs.routes';

@Component({
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <div class="container h-100 d-flex flex-column py-2">
      <nav class="nav nav-tabs flex-column flex-sm-row flex-shrink-0">
        @for (item of navItems; track item.route) {
          <a class="nav-item nav-link" [routerLink]="item.route" routerLinkActive="active">
            {{ item.text }}
          </a>
        }
      </nav>

      <div class="d-flex flex-column flex-fill px-1 overflow-auto">
        <router-outlet></router-outlet>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      :host {
        height: 100%;
      }
    `,
  ],
})
export class Home {
  readonly navItems = childRoutes.flatMap((x) => {
    const title = x.data?.['title'];
    return typeof title === 'string' ? [new InternalRoute(title, x.path)] : [];
  });
}
