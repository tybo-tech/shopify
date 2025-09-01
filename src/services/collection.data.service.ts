import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ICollectionData } from 'server/models/ICollection';
import { api } from 'src/settings';

@Injectable({
  providedIn: 'root',
})
export class CollectionDataService<T> {
  private apiUrl = `${api}/collection-data`; // Replace with your actual backend API URL

  constructor(private http: HttpClient) {}

  // Get all entries for a specific collection name
  getDataByCollectionName(
    collectionName: string
  ): Observable<ICollectionData<T>[]> {
    const url = `${this.apiUrl}/list.php?collection=${collectionName}`;
    return this.http.get<ICollectionData<T>[]>(url);
  }

  // Get a single entry by ID
  getDataById(id: number): Observable<ICollectionData<T>> {
    const url = `${this.apiUrl}/get.php?id=${id}`;
    return this.http.get<ICollectionData<T>>(url);
  }

  // Get all entries with a specific parent ID
  getDataByParentId(
    parentId: number | string,
    collectionId: string
  ): Observable<ICollectionData<T>[]> {
    const url = `${this.apiUrl}/get-by-parent.php?parentId=${parentId}&collectionId=${collectionId}`;
    return this.http.get<ICollectionData<T>[]>(url);
  }

  // Add a new entry
  addData(data: ICollectionData<T>): Observable<ICollectionData<T>> {
    const url = `${this.apiUrl}/save.php`;
    return this.http.post<ICollectionData<T>>(url, data);
  }

  // Update an existing entry
  updateData(data: ICollectionData<T>): Observable<ICollectionData<T>> {
    const url = `${this.apiUrl}/save.php`;
    return this.http.put<ICollectionData<T>>(url, data);
  }

  // Delete an entry by ID
  deleteData(id: number): Observable<any> {
    const url = `${this.apiUrl}/delete.php?id=${id}`;
    return this.http.delete(url);
  }

  // Delete all entries under a collection name
  deleteDataByCollectionName(collectionName: string): Observable<any> {
    const url = `${this.apiUrl}/delete.php?collection=${collectionName}`;
    return this.http.delete(url);
  }
}
