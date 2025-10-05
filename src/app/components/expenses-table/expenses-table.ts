import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { Expense } from '../../models/expense.model';

@Component({
  selector: 'app-expenses-table',
  standalone: true,
  imports: [CommonModule, DatePipe],
  templateUrl: './expenses-table.html',
})
export class ExpensesTable {
  @Input() expenses: Expense[] = [];
  @Output() edit = new EventEmitter<Expense>();
  @Output() delete = new EventEmitter<string>();

  editExpense(exp: Expense) {
    this.edit.emit(exp);
  }

  deleteExpense(id: string) {
    this.delete.emit(id);
  }
}
