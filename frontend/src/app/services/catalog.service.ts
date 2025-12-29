import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { AuthService } from '../auth/auth.service';

export interface CatalogueItem {
  skuCode: string;
  quantite: number;
  prix: number;
}

@Injectable({
  providedIn: 'root'
})
export class CatalogService {

  private http = inject(HttpClient);
  private authService = inject(AuthService);
  private apiUrl = `${environment.apiUrl}/api/catalogue`;

  getAllCatalogueItems(): Observable<CatalogueItem[]> {
    const token = this.authService.accessToken;

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    });

    return this.http.get<CatalogueItem[]>(`${this.apiUrl}/all`, { headers });
  }
}
