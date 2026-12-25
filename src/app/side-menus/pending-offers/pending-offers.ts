import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { throwError } from 'rxjs';
import { ToastService } from '../../core';

@Component({
  imports: [],
  selector: 'app-pending-offers',
  templateUrl: './pending-offers.html',
  styleUrl: './pending-offers.css',
})
export class PendingOffers {
  private toast = inject(ToastService);
  private httpClient = inject(HttpClient);

  showPrimary() {
    this.toast.primary('I am a primary toast');
  }
  showInfo() {
    this.toast.info('I am an info toast');
  }
  showWarning() {
    this.toast.warning('I am a warning toast');
  }
  showSuccess() {
    this.toast.success('I am a success toast, will disappear in 10s.', 10);
  }
  showDanger() {
    this.toast.error('I am a danger toast');
  }

  callApi() {
    throwError(
      () =>
        new HttpErrorResponse({
          error: 'Simulated API error response',
          status: 400,
          statusText: 'Bad Request',
        }),
    ).subscribe({
      next: (_) => {
        this.toast.success('API call successful!');
      },
      error: (e: HttpErrorResponse) => {
        this.toast.error(e.message || 'API call failed.');
      },
    });
  }
}
