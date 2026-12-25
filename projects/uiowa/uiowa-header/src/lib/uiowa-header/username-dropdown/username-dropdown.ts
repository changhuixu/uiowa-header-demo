import { Component, inject, input, output } from '@angular/core';
import { ClickOutside } from '../../click-outside';
import { LoginService } from '../../login.service';
import { HeaderUser } from '../../models';

@Component({
  imports: [ClickOutside],
  selector: 'uiowa-username-dropdown',
  templateUrl: './username-dropdown.html',
  styleUrl: './username-dropdown.css',
})
export class UsernameDropdown {
  user = input<HeaderUser>();
  stopImpersonation = output();
  showMenu = false;
  loginService = inject(LoginService);

  logout() {
    this.loginService.logout();
  }

  login() {
    this.loginService.login();
  }
}
