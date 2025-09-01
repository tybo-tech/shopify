// src/app/crud.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { api } from 'src/settings';
import { Companies } from 'src/schema';
import { IInclude } from 'src/utils.models';

@Injectable({
  providedIn: 'root',
})
export class CrudService<T = any> {
  private apiUrl = `${api}/operations/run.php`; // Replace with your actual backend API URL

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token'); // Assuming you store the token in local storage
    return new HttpHeaders({
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    });
  }

  add(table: string, data: any): Observable<T> {
    const headers = this.getHeaders();
    delete data.created_at;
    const operation = 'add';
    return this.http.post<T>(this.apiUrl, { operation, table, data });
  }

  get(
    table: string,
    id: number | string,
    includes: IInclude[] = []
  ): Observable<T> {
    const headers = this.getHeaders();
    const operation = 'get';
    return this.http.post<T>(this.apiUrl, {
      operation,
      table,
      data: { id, includes },
    });
  }
  getChildren(table: string, id: number, col: string): Observable<T> {
    const headers = this.getHeaders();
    const operation = 'get-children';
    return this.http.post<T>(this.apiUrl, {
      operation,
      table,
      data: { id, col },
    });
  }

  update(table: string, id: number, data: any): Observable<T> {
    const headers = this.getHeaders();
    return this.http.post<T>(this.apiUrl, {
      operation: 'update',
      table,
      data: { id, ...data },
    });
  }

  delete(table: string, id: number) {
    const headers = this.getHeaders();
    const operation = 'delete';
    // if (confirm(table + ' will be deleted.')) {

    // }
    this.http
      .post<T>(this.apiUrl, { operation, table, data: { id } })
      .subscribe();
  }

  list(
    table: string,
    includes: IInclude[] = [],
    show_in_nav = 0,
    parent_ony = 0
  ): Observable<T[]> {
    const headers = this.getHeaders();
    const operation = 'list';
    return this.http.post<T[]>(this.apiUrl, {
      operation,
      table,
      data: { includes, show_in_nav, parent_ony },
    });
  }
  radius(
    latitude: number,
    longitude: number,
    radius: number
  ): Observable<Companies[]> {
    const headers = this.getHeaders();
    const operation = 'radius';
    const table = 'companies';
    return this.http.post<Companies[]>(this.apiUrl, {
      operation,
      table,
      data: { latitude, longitude, radius },
    });
  }
}
