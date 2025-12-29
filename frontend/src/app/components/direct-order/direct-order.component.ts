import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject } from '@angular/core';
import { environment } from '../../../environments/environment';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-direct-order',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="order-container">
      <h1>🛒 Nouvelle Commande</h1>
      
      @if (success()) {
        <div class="success-box">
          <h2>✅ Commande envoyée avec succès!</h2>
          <p>Un email de confirmation sera envoyé à <strong>{{ orderData.email }}</strong></p>
          <button (click)="resetForm()">Nouvelle commande</button>
        </div>
      } @else {
        <form (ngSubmit)="submitOrder()">
          <h2>📦 Produits à commander</h2>
          
          <div class="product-item">
            <label>SKU Code:</label>
            <select [(ngModel)]="orderData.skucode" name="skucode" required>
              <option value="iphone_13">iPhone 13 - 699€</option>
              <option value="galaxy_s21">Galaxy S21 - 599€</option>
              <option value="macbook_pro">MacBook Pro - 2500€</option>
            </select>
          </div>
          
          <div class="product-item">
            <label>Quantité:</label>
            <input type="number" [(ngModel)]="orderData.quantite" name="quantite" min="1" max="10" required>
          </div>
          
          <div class="product-item">
            <label>Prix unitaire (€):</label>
            <input type="number" [(ngModel)]="orderData.prix" name="prix" step="0.01" required>
          </div>
          
          <h2>👤 Informations client</h2>
          
          <div class="form-group">
            <label>Nom:</label>
            <input type="text" [(ngModel)]="orderData.nom" name="nom" required placeholder="Votre nom">
          </div>
          
          <div class="form-group">
            <label>Prénom:</label>
            <input type="text" [(ngModel)]="orderData.prenom" name="prenom" required placeholder="Votre prénom">
          </div>
          
          <div class="form-group">
            <label>Email:</label>
            <input type="email" [(ngModel)]="orderData.email" name="email" required placeholder="votre@email.com">
          </div>
          
          @if (error()) {
            <div class="error-box">
              <p>❌ {{ error() }}</p>
            </div>
          }
          
          <button type="submit" [disabled]="loading()">
            @if (loading()) {
              Envoi en cours...
            } @else {
              Passer la commande
            }
          </button>
        </form>
      }
      
      <div class="debug-info">
        <h3>Debug Info:</h3>
        <p>Token disponible: {{ authService.isLoggedIn ? 'Oui' : 'Non' }}</p>
        <p>API URL: {{ apiUrl }}</p>
      </div>
    </div>
  `,
  styles: [`
    .order-container {
      min-height: 100vh;
      padding: 2rem;
      background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
      color: white;
    }
    
    h1 { text-align: center; margin-bottom: 2rem; }
    h2 { color: #667eea; margin: 1.5rem 0 1rem; }
    
    form {
      max-width: 500px;
      margin: 0 auto;
      background: rgba(255, 255, 255, 0.05);
      padding: 2rem;
      border-radius: 16px;
      backdrop-filter: blur(10px);
    }
    
    .form-group, .product-item {
      margin-bottom: 1rem;
    }
    
    label {
      display: block;
      margin-bottom: 0.5rem;
      color: rgba(255, 255, 255, 0.8);
    }
    
    input, select {
      width: 100%;
      padding: 0.75rem;
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 8px;
      background: rgba(255, 255, 255, 0.1);
      color: white;
      font-size: 1rem;
    }
    
    input::placeholder { color: rgba(255, 255, 255, 0.4); }
    
    button {
      width: 100%;
      padding: 1rem;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: none;
      border-radius: 10px;
      font-size: 1.1rem;
      cursor: pointer;
      margin-top: 1rem;
      transition: transform 0.2s;
    }
    
    button:hover:not(:disabled) { transform: scale(1.02); }
    button:disabled { opacity: 0.6; cursor: not-allowed; }
    
    .success-box {
      max-width: 500px;
      margin: 2rem auto;
      background: rgba(40, 167, 69, 0.2);
      padding: 2rem;
      border-radius: 16px;
      text-align: center;
      border: 1px solid rgba(40, 167, 69, 0.5);
    }
    
    .error-box {
      background: rgba(220, 53, 69, 0.2);
      padding: 1rem;
      border-radius: 8px;
      margin: 1rem 0;
      border: 1px solid rgba(220, 53, 69, 0.5);
    }
    
    .debug-info {
      max-width: 500px;
      margin: 2rem auto;
      padding: 1rem;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 8px;
      font-size: 0.85rem;
      color: rgba(255, 255, 255, 0.6);
    }
    
    .debug-info h3 { color: #667eea; margin-bottom: 0.5rem; }
  `]
})
export class DirectOrderComponent {
  private http = inject(HttpClient);
  authService = inject(AuthService);

  apiUrl = `${environment.apiUrl}/api/commande`;

  loading = signal(false);
  success = signal(false);
  error = signal<string | null>(null);

  orderData = {
    skucode: 'iphone_13',
    quantite: 1,
    prix: 699,
    nom: '',
    prenom: '',
    email: ''
  };

  submitOrder(): void {
    this.loading.set(true);
    this.error.set(null);

    const payload = {
      articleLigneCommandeDtoList: [
        {
          skucode: this.orderData.skucode,
          quantite: this.orderData.quantite,
          prix: this.orderData.prix
        }
      ],
      nom: this.orderData.nom,
      prenom: this.orderData.prenom,
      email: this.orderData.email
    };

    console.log('Submitting order:', payload);

    let headers = new HttpHeaders({ 'Content-Type': 'application/json' });

    // Add auth token if available
    const token = this.authService.accessToken;
    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
      console.log('Using auth token');
    } else {
      console.log('No auth token available');
    }

    this.http.post(this.apiUrl, payload, { headers, responseType: 'text' }).subscribe({
      next: (response) => {
        console.log('Order response:', response);
        this.success.set(true);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Order error:', err);
        this.error.set(`Erreur: ${err.status} - ${err.message || 'Erreur lors de la commande'}`);
        this.loading.set(false);
      }
    });
  }

  resetForm(): void {
    this.success.set(false);
    this.orderData = {
      skucode: 'iphone_13',
      quantite: 1,
      prix: 699,
      nom: '',
      prenom: '',
      email: ''
    };
  }
}
