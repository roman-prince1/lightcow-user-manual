import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private baseUrl = 'http://127.0.0.1:8000/api';

  constructor(private http: HttpClient) {}

  getCategories(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/categories`);
  }

  getArticle(slug: string): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/articles/${slug}`);
  }

  search(query: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/articles/search?q=${query}`);
  }
}