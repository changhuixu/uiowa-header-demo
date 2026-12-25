import { Component, computed, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'footer[uiowa-footer]',
  templateUrl: './uiowa-footer.html',
  styleUrl: './uiowa-footer.css',
})
export class UiowaFooter {
  year = new Date().getFullYear();
  emailLinkText = input<string>('Business Services IT');
  emailAddress = input<string>('changhui-xu@uiowa.edu');
  emailSubject = input<string>('Questions about the uiowa-header');
  emailHref = computed<string>(
    () => `mailto:${this.emailAddress()}?subject=${encodeURIComponent(this.emailSubject())}`,
  );
}
