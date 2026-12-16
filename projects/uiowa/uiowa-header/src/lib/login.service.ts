import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LoginService {
  returnUri = '';

  login(): void {
    this.redirect(`account/login?returnUri=${encodeURIComponent(this.returnUri)}`);
  }

  logout(): void {
    this.redirect('account/logout');
  }

  private redirect(path: string): void {
    const url = new URL(path, document.baseURI).href;
    try {
      window.location.replace(url);
    } catch {
      window.location.href = url;
    }
  }
}
