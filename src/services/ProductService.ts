import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Categories, Products } from 'src/schema';
import { api } from 'src/settings';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private apiUrl = `${api}/products`;

  constructor(private http: HttpClient) {}

  addProduct(product: Products): Observable<Products> {
    product.campany_id = 8;
    const url = `${this.apiUrl}/add.php`;
    return this.http.post<Products>(url, product);
  }

  getProduct(productId: number): Observable<Products> {
    const url = `${this.apiUrl}/get.php?id=${productId}`;
    return this.http.get<Products>(url);
  }
  filter_by_catergory(catergory_id: string): Observable<Products[]> {
    const url = `${this.apiUrl}/filter.php?id=${catergory_id}`;
    return this.http.get<Products[]>(url);
  }
  get_catergory_with_products(catergory_id: string): Observable<Categories> {
    const url = `${this.apiUrl}/get-catergory.php?id=${catergory_id}`;
    return this.http.get<Categories>(url);
  }

  listProducts(
    options = { featured: 0, category_id: 0 }
  ): Observable<Products[]> {
    const url = `${this.apiUrl}/list.php?featured=${options.featured}&category_id=${options.category_id}`;
    return this.http.get<Products[]>(url);
  }

  updateProduct(product: Products): Observable<Products> {
    const url = `${this.apiUrl}/update.php`;
    return this.http.post<Products>(url, product);
  }
}
