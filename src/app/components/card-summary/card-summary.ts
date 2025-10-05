import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card-summary',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './card-summary.html',
  styleUrls: ['./card-summary.css'],
})
export class CardSummaryComponent {
  @Input() title!: string;
  @Input() value!: string | number;
}
