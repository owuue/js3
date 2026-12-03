import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Product {
  id?: number;
  title: string;
  category: string;
  price: number;
  stock: number;
}

@Injectable({ providedIn: 'root' })
export class ProductsService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/products'; // json-server (див. README)

  list(): Observable<Product[]> { return this.http.get<Product[]>(this.apiUrl); }
  get(id: number): Observable<Product> { return this.http.get<Product>(`${this.apiUrl}/${id}`); }
  create(p: Product): Observable<Product> { return this.http.post<Product>(this.apiUrl, p); }
  update(id: number, p: Product): Observable<Product> { return this.http.put<Product>(`${this.apiUrl}/${id}`, p); }
  delete(id: number): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/${id}`); }
}
