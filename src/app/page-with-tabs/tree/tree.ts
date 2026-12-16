import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-tree',
  imports: [],
  templateUrl: './tree.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './tree.css',
})
export class Tree {}
