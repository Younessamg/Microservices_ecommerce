import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CommandeRequest } from '../models/product.model';
import { environment } from '../../environments/environment';
import { AuthService } from '../auth/auth.service';

@Injectable({
    providedIn: 'root'
})
export class OrderService {
    private http = inject(HttpClient);
    private authService = inject(AuthService);
    private apiUrl = `${environment.apiUrl}/api/commande`;

    createOrder(order: CommandeRequest): Observable<string> {
        return this.http.post(this.apiUrl, order, {
            headers: this.getAuthHeaders(),
            responseType: 'text'
        });
    }

    private getAuthHeaders(): HttpHeaders {
        return new HttpHeaders({
            'Authorization': `Bearer ${this.authService.accessToken}`,
            'Content-Type': 'application/json'
        });
    }
}
