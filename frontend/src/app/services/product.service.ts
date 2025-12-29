import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/product.model';
import { environment } from '../../environments/environment';
import { AuthService } from '../auth/auth.service';

@Injectable({
    providedIn: 'root'
})
export class ProductService {
    private http = inject(HttpClient);
    private authService = inject(AuthService);
    private apiUrl = `${environment.apiUrl}/api/produits`;

    getProducts(): Observable<Product[]> {
        const token = this.authService.accessToken;

        // Debug: Log token info
        console.log('Access token available:', !!token);
        console.log('Token (first 50 chars):', token?.substring(0, 50));

        if (!token) {
            console.error('No access token available!');
        }

        const headers = new HttpHeaders({
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        });

        console.log('Sending request to:', this.apiUrl);
        console.log('Authorization header:', headers.get('Authorization')?.substring(0, 60) + '...');

        return this.http.get<Product[]>(this.apiUrl, { headers });
    }
}
