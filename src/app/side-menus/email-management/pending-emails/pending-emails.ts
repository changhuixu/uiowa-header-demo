import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-pending-emails',
  imports: [],
  templateUrl: './pending-emails.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './pending-emails.css',
})
export class PendingEmails {}
