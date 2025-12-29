/**
 * Service API pour le domaine Produit
 * Mappé depuis ProduitController backend
 */

import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { AuthService } from '../../../auth/auth.service';
import { ProduitRequest, ProduitResponse } from '../../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductApiService {
  private readonly http = inject(HttpClient);
  private readonly authService = inject(AuthService);
  private readonly apiUrl = `${environment.apiUrl}/api/produits`;

  /**
   * GET /api/produits
   * Récupère la liste de tous les produits
   */
  getAllProduits(): Observable<ProduitResponse[]> {
    return this.http.get<ProduitResponse[]>(this.apiUrl, {
      headers: this.getAuthHeaders()
    });
  }

  /**
   * POST /api/produits
   * Crée un nouveau produit
   */
  createProduit(produit: ProduitRequest): Observable<void> {
    return this.http.post<void>(this.apiUrl, produit, {
      headers: this.getAuthHeaders()
    });
  }

  /**
   * PUT /api/produits/{id}
   * Met à jour un produit existant
   */
  updateProduit(id: string, produit: ProduitRequest): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, produit, {
      headers: this.getAuthHeaders()
    });
  }

  /**
   * DELETE /api/produits/{id}
   * Supprime un produit
   */
  deleteProduit(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, {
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

