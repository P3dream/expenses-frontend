import { Component, Input, Output, EventEmitter, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Expense } from '../../models/expense.model';

import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

interface ExpenseForm {
  id?: string;
  description?: string;
  category?: string;
  amount?: number;
  date?: Date | null;
  notes?: string;
}

@Component({
  selector: 'app-expense-modal',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './expense-modal.html',
})
export class ExpenseModal implements OnChanges {
  @Input() expense?: Expense;
  @Output() saveExpense = new EventEmitter<Expense>();
  @Output() close = new EventEmitter<void>();

  editableExpense: ExpenseForm = {} as ExpenseForm;

  ngOnChanges() {
    if (this.expense) {
      let dateObj: Date | null = null;
      if (this.expense.date) {
        if (typeof this.expense.date === 'string') {
          const [year, month, day] = this.expense.date.split('-').map(Number);
          dateObj = new Date(year, month - 1, day);
        } else {
          dateObj = new Date(this.expense.date);
        }
      }

      this.editableExpense = {
        ...this.expense,
        date: dateObj
      };
    } else {
      this.editableExpense = {} as ExpenseForm;
    }
  }

  save() {
    if (
      !this.editableExpense.date ||
      !this.editableExpense.description ||
      !this.editableExpense.category ||
      this.editableExpense.amount == null
    ) {
      alert('Please fill all required fields');
      return;
    }

    const d = this.editableExpense.date!;
    const formattedDate = `${d.getFullYear()}-${(d.getMonth()+1).toString().padStart(2,'0')}-${d.getDate().toString().padStart(2,'0')}`;

    const expenseToEmit: Expense = {
      id: this.editableExpense.id ?? '',
      description: this.editableExpense.description,
      category: this.editableExpense.category,
      amount: Number(this.editableExpense.amount),
      date: formattedDate,
      notes: this.editableExpense.notes ?? undefined
    };

    this.saveExpense.emit(expenseToEmit);
  }

  cancel() {
    this.close.emit();
  }
}
