import { Component, computed, inject } from '@angular/core';
import {
  ActivatedRoute,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
} from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import {
  NgbDropdown,
  NgbDropdownItem,
  NgbDropdownMenu,
  NgbDropdownToggle,
} from '@ng-bootstrap/ng-bootstrap/dropdown';
import { childRoutes } from '../side-menus.routes';

interface SideNavItem {
  icon: IconDefinition;
  text: string;
  path: string;
}

@Component({
  imports: [
    RouterLink,
    RouterLinkActive,
    FontAwesomeModule,
    RouterOutlet,
    NgbDropdown,
    NgbDropdownToggle,
    NgbDropdownMenu,
    NgbDropdownItem,
  ],
  selector: 'app-layout',
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly sideNavItems: SideNavItem[] = childRoutes.flatMap((route) => {
    const text = route.data?.['text'];
    return typeof text === 'string' && typeof route.path === 'string'
      ? [{ icon: route.data?.['icon'], text, path: route.path }]
      : [];
  });

  readonly heading = computed(() => {
    this.router.lastSuccessfulNavigation();
    const text = this.activatedRoute.snapshot.firstChild?.data['text'];
    return typeof text === 'string' ? text : null;
  });
}
