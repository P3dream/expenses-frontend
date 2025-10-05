import { HttpClientModule } from '@angular/common/http';
import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CardSummaryComponent } from '../../components/card-summary/card-summary';
import { ExpensesTable } from '../../components/expenses-table/expenses-table';
import { ExpenseModal } from '../../components/expense-modal/expense-modal';
import { ExpensesService } from '../../services/expenses.service';
import { Expense } from '../../models/expense.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    CardSummaryComponent,
    ExpensesTable,
    ExpenseModal,
  ],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'],
})
export class Dashboard implements OnInit {
  showModal = signal(false);
  selectedExpense?: Expense;

  filter = {
    period: '', // day | week | month | ''
    categories: '', // "food,transport"
  };
  filterMessage = signal('Showing all expenses');

  constructor(public expensesService: ExpensesService) {}

  ngOnInit() {
    this.loadExpenses();
  }

  get totalAmount() {
    const total = this.expensesService.expenses().reduce(
      (sum, e) => sum + Number(e.amount),
      0
    );
    return new Intl.NumberFormat('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(total);
  }

  openModal(expense?: Expense) {
    this.selectedExpense = expense;
    this.showModal.set(true);
  }

  handleSave(expense: Expense) {
    const expenseToSave: Expense = {
      ...expense,
      amount: Number(expense.amount),
      date: expense.date,
    };

    const request$ = expense.id
      ? this.expensesService.updateExpense(expenseToSave)
      : this.expensesService.addExpense(expenseToSave);

    request$.subscribe(() => {
      this.applyFilter();
      this.showModal.set(false);
    });
  }


  handleClose() {
    this.showModal.set(false);
  }

  handleDelete(id: string) {
    if (confirm('Are you sure you want to delete this expense?')) {
      this.expensesService.deleteExpense(id).subscribe(() => this.applyFilter());
    }
  }

  applyFilter() {
    const params: any = {};
    if (this.filter.period) params.period = this.filter.period;
    if (this.filter.categories) params.categories = this.filter.categories;

    this.loadExpenses(params);

    const messages: string[] = [];
    if (this.filter.period) {
      if (this.filter.period === 'day') messages.push("Showing today's expenses");
      if (this.filter.period === 'week') messages.push('Showing this week expenses');
      if (this.filter.period === 'month') messages.push('Showing this month expenses');
    }
    if (this.filter.categories) {
      messages.push(`Filtering by category: ${this.filter.categories}`);
    }
    if (!messages.length) messages.push('Showing all expenses');

    this.filterMessage.set(messages.join(' • '));
  }

  loadExpenses(params?: any) {
    this.expensesService.loadExpenses(params);
  }
}
