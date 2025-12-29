/**
 * Service API pour le domaine Catalogue/Stock
 * Mappé depuis CatalogueController backend
 */

import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { AuthService } from '../../../auth/auth.service';
import { CatalogueItem, CatalogueStockResponse } from '../../models/catalog.model';

@Injectable({
  providedIn: 'root'
})
export class CatalogApiService {
  private readonly http = inject(HttpClient);
  private readonly authService = inject(AuthService);
  private readonly apiUrl = `${environment.apiUrl}/api/catalogue`;

  /**
   * GET /api/catalogue?skuCode=xxx&skuCode=yyy
   * Vérifie le stock pour plusieurs SKUs
   */
  checkStock(skuCodes: string[]): Observable<CatalogueStockResponse[]> {
    let params = new HttpParams();
    skuCodes.forEach(sku => {
      params = params.append('skuCode', sku);
    });

    return this.http.get<CatalogueStockResponse[]>(this.apiUrl, {
      params,
      headers: this.getAuthHeaders()
    });
  }

  /**
   * GET /api/catalogue/all
   * Récupère tous les items du catalogue avec stock et prix
   */
  getAllCatalogueItems(): Observable<CatalogueItem[]> {
    return this.http.get<CatalogueItem[]>(`${this.apiUrl}/all`, {
      headers: this.getAuthHeaders()
    });
  }

  private getAuthHeaders(): HttpHeaders {
    const token = this.authService.accessToken;
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }
}

