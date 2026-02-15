import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface PricingRecord {
  id: number;
  storeId: string;
  sku: string;
  productName: string;
  price: number;
  date: string;
}

export interface SearchResponse {
  data: PricingRecord[];
  meta: {
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
  };
}

@Injectable({
  providedIn: 'root'
})
export class PricingService {
  // Assuming backend runs on port 3000
  private apiUrl = 'http://localhost:3000/api/pricing';

  constructor(private http: HttpClient) { }

  uploadPricing(file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post(`${this.apiUrl}/upload`, formData);
  }

  searchPricing(filters: any, page: number = 1, pageSize: number = 10): Observable<SearchResponse> {
    let params = new HttpParams()
      .set('page', page)
      .set('pageSize', pageSize);

    if (filters.storeId) params = params.set('storeId', filters.storeId);
    if (filters.sku) params = params.set('sku', filters.sku);
    if (filters.productName) params = params.set('productName', filters.productName);
    if (filters.dateFrom) params = params.set('dateFrom', filters.dateFrom);
    if (filters.dateTo) params = params.set('dateTo', filters.dateTo);

    return this.http.get<SearchResponse>(`${this.apiUrl}`, { params });
  }

  getPricingById(id: number): Observable<PricingRecord> {
    return this.http.get<PricingRecord>(`${this.apiUrl}/${id}`);
  }

  updatePricing(id: number, data: any): Observable<PricingRecord> {
    return this.http.put<PricingRecord>(`${this.apiUrl}/${id}`, data);
  }
}
