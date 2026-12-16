import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-print-orders',
  imports: [],
  templateUrl: './print-orders.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './print-orders.css',
})
export class PrintOrders {}
