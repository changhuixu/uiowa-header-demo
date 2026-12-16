import { Injectable, signal } from '@angular/core';

export type ToastType = 'primary' | 'success' | 'info' | 'warning' | 'error';

export interface Toast {
  readonly content: string;
  readonly toastType: ToastType;
  readonly delay: number;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private readonly _toasts = signal<readonly Toast[]>([]);
  readonly toasts = this._toasts.asReadonly();

  show(
    message: string,
    toastType: ToastType,
    delay = 5,
  ): void {
    this._toasts.update((toasts) => [
      ...toasts,
      {
        toastType,
        delay,
        content: message,
      },
    ]);
  }

  remove(toast: Toast): void {
    this._toasts.update((toasts) => toasts.filter((t) => t !== toast));
  }

  primary(message: string, delay = 5): void {
    this.show(message, 'primary', delay);
  }

  success(message: string, delay = 5): void {
    this.show(message, 'success', delay);
  }

  info(message: string, delay = 5): void {
    this.show(message, 'info', delay);
  }

  warning(message: string, delay = 5): void {
    this.show(message, 'warning', delay);
  }

  error(message: string, delay = 5): void {
    this.show(message, 'error', delay);
  }

  clear(): void {
    this._toasts.set([]);
  }
}
