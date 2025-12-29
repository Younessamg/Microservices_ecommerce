/**
 * Service API pour le domaine Commande
 * Mappé depuis CommandeController backend
 */

import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { AuthService } from '../../../auth/auth.service';
import { CommandeRequest, CommandeResponse } from '../../models/order.model';

@Injectable({
  providedIn: 'root'
})
export class OrderApiService {
  private readonly http = inject(HttpClient);
  private readonly authService = inject(AuthService);
  private readonly apiUrl = `${environment.apiUrl}/api/commande`;

  /**
   * POST /api/commande
   * Crée une nouvelle commande
   * Retourne un message de succès ou d'erreur (circuit breaker)
   */
  createCommande(commande: CommandeRequest): Observable<string> {
    return this.http.post(this.apiUrl, commande, {
      headers: this.getAuthHeaders(),
      responseType: 'text'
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

