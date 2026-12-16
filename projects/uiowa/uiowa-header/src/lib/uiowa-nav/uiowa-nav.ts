import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ClickOutside } from '../click-outside';
import { ExternalLink, InternalRoute } from '../models';
import { NavService } from '../nav.service';

@Component({
  selector: 'nav[uiowa-nav]',
  imports: [RouterLink, RouterLinkActive, ClickOutside],
  templateUrl: './uiowa-nav.html',
  styleUrls: [
    './uiowa-nav.css',
    './menu-item.css',
    './internal-routes.css',
    './external-links.css',
  ],
  host: {
    id: 'primary-navbar',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UiowaNav {
  externalLinks = input<ExternalLink[]>();
  internalRoutes = input<InternalRoute[]>();
  private readonly openMenu = signal<InternalRoute | null>(null);

  navService = inject(NavService);

  isMenuOpen(item: InternalRoute): boolean {
    return this.openMenu() === item;
  }

  toggleMenuCollapse(item: InternalRoute): void {
    this.openMenu.update((openMenu) => {
      return openMenu === item ? null : item;
    });
  }

  collapseMenu(item: InternalRoute): void {
    if (this.isMenuOpen(item)) {
      this.openMenu.set(null);
    }
  }
}
