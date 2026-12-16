import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  OnDestroy,
  OnInit,
  output,
} from '@angular/core';
import { Subscription, timer } from 'rxjs';
import { ToastService, ToastType } from '../services/toast.service';

@Component({
  selector: 'uiowa-toast',
  host: {
    '[attr.role]': 'role()',
    '[attr.aria-live]': 'ariaLive()',
    'aria-atomic': 'true',
    class: 'toast d-block fs-6',
    '[class]': 'cssClass()',
    '(mouseenter)': 'stopTimer()',
    '(mouseleave)': 'startTimer()',
  },
  template: `<div class="toast-body">{{ message() }}</div>`,
  styles: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UiowaToast implements OnInit, OnDestroy {
  protected role = computed(() => (this.toastType() === 'error' ? 'alert' : 'polite'));
  protected ariaLive = computed(() => (this.toastType() === 'error' ? 'assertive' : 'status'));
  protected cssClass = computed(() => {
    switch (this.toastType()) {
      case 'primary':
        return 'bg-primary text-white';
      case 'success':
        return 'bg-success text-white';
      case 'info':
        return 'bg-info text-dark';
      case 'warning':
        return 'bg-warning text-dark';
      case 'error':
        return 'bg-danger text-white';
    }
  });
  readonly delay = input.required<number>();
  readonly toastType = input.required<ToastType>();
  readonly message = input.required<string>();

  hidden = output<boolean>();
  private _subscription?: Subscription;

  ngOnInit(): void {
    this.startTimer();
  }

  ngOnDestroy(): void {
    this.stopTimer();
  }

  protected startTimer(): void {
    this.stopTimer();
    this._subscription = timer(this.delay() * 1000).subscribe(() => {
      this.hidden.emit(true);
    });
  }

  protected stopTimer(): void {
    this._subscription?.unsubscribe();
    this._subscription = undefined;
  }
}

@Component({
  selector: 'app-toasts',
  imports: [UiowaToast],
  template: `
    @for (toast of toastService.toasts(); track toast) {
      <uiowa-toast
        (hidden)="toastService.remove(toast)"
        [delay]="toast.delay"
        [toastType]="toast.toastType"
        [message]="toast.content"
      />
    }
  `,
  host: {
    class: 'toast-container position-fixed top-0 end-0 p-3',
    style: 'z-index: 1200',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppToasts {
  toastService = inject(ToastService);
}
