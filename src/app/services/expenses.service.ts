import { Injectable, signal } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Expense } from '../models/expense.model';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ExpensesService {
  private apiUrl = environment.apiUrl;
  public expenses = signal<Expense[]>([]);

  constructor(private http: HttpClient) {}


  loadExpenses(filters?: { period?: string; categories?: string; startDate?: string; endDate?: string; order?: string }) {
    let params = new HttpParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params = params.set(key, value);
      });
    }

    this.http.get<Expense[]>(this.apiUrl, { params }).subscribe((data) => {
      this.expenses.set(data);
    });
  }

addExpense(expense: Partial<Expense>): Observable<Expense> {
  if (expense.id === '') {
    delete expense.id;
  }
  return this.http.put<Expense>(this.apiUrl, expense);
}

  updateExpense(expense: Expense): Observable<Expense> {
    return this.http.put<Expense>(this.apiUrl, expense);
  }

  deleteExpense(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
