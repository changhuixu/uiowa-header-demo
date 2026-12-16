import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-failed-emails',
  imports: [],
  templateUrl: './failed-emails.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './failed-emails.css',
})
export class FailedEmails {}
