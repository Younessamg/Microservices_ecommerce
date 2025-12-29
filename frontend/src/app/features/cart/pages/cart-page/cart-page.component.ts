/**
 * Composant : Page Panier
 * Affiche les articles du panier et permet de passer commande
 */

import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../../../core/services/cart.service';
import { OrderApiService } from '../../../../core/services/api/order-api.service';
import { AuthService } from '../../../../auth/auth.service';
import { CommandeRequest } from '../../../../core/models/order.model';

@Component({
  selector: 'app-cart-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="cart-container">
      <div class="cart-header">
        <h1>🛒 Mon Panier</h1>
        <button class="btn btn-secondary" routerLink="/products">
          ← Continuer les achats
        </button>
      </div>

      @if (this.cartService.isEmpty()) {
        <div class="empty-cart">
          <div class="empty-cart-icon">🛒</div>
          <h2>Votre panier est vide</h2>
          <p>Découvrez nos produits et ajoutez-les à votre panier</p>
          <button class="btn btn-primary" routerLink="/products">
            Voir les produits
          </button>
        </div>
      } @else {
        <div class="cart-content">
          <!-- Liste des articles -->
          <div class="cart-items">
            @for (item of this.cartService.cartItems(); track item.product.id) {
              <div class="cart-item card">
                <div class="item-info">
                  <h3>{{ item.product.libelle }}</h3>
                  <p class="item-description">{{ item.product.description }}</p>
                  <div class="item-meta">
                    <span class="item-price">{{ item.product.prix | number:'1.2-2' }} €</span>
                    @if (item.stockInfo) {
                      <span class="stock-badge" [class.in-stock]="item.stockInfo.available">
                        {{ item.stockInfo.available ? '✓ En stock' : '✗ Rupture' }}
                      </span>
                    }
                  </div>
                </div>
                <div class="item-controls">
                  <div class="quantity-controls">
                    <button 
                      class="btn-quantity"
                      (click)="updateQuantity(item.product.id, item.quantity - 1)"
                      [disabled]="item.quantity <= 1">
                      −
                    </button>
                    <input 
                      type="number" 
                      class="quantity-input"
                      [value]="item.quantity"
                      (change)="onQuantityChange(item.product.id, $event)"
                      min="1">
                    <button 
                      class="btn-quantity"
                      (click)="updateQuantity(item.product.id, item.quantity + 1)">
                      +
                    </button>
                  </div>
                  <div class="item-total">
                    {{ (item.product.prix * item.quantity) | number:'1.2-2' }} €
                  </div>
                  <button 
                    class="btn btn-danger"
                    (click)="removeItem(item.product.id)">
                    🗑️
                  </button>
                </div>
              </div>
            }
          </div>

          <!-- Résumé et commande -->
          <div class="cart-summary card">
            <h2>Résumé</h2>
            <div class="summary-line">
              <span>Articles :</span>
              <span>{{ this.cartService.totalItems() }}</span>
            </div>
            <div class="summary-line">
              <span>Sous-total :</span>
              <span>{{ this.cartService.totalPrice() | number:'1.2-2' }} €</span>
            </div>
            <div class="summary-total">
              <span>Total :</span>
              <span class="total-price">{{ this.cartService.totalPrice() | number:'1.2-2' }} €</span>
            </div>

            <hr class="divider">

            <!-- Formulaire client -->
            <form (ngSubmit)="submitOrder()" [class.submitting]="isSubmitting()">
              <div class="form-group">
                <label class="form-label">Nom *</label>
                <input 
                  type="text" 
                  class="form-input"
                  [(ngModel)]="customerForm.nom"
                  name="nom"
                  required>
              </div>
              <div class="form-group">
                <label class="form-label">Prénom *</label>
                <input 
                  type="text" 
                  class="form-input"
                  [(ngModel)]="customerForm.prenom"
                  name="prenom"
                  required>
              </div>
              <div class="form-group">
                <label class="form-label">Email *</label>
                <input 
                  type="email" 
                  class="form-input"
                  [(ngModel)]="customerForm.email"
                  name="email"
                  required>
              </div>

              @if (errorMessage()) {
                <div class="error-message">
                  {{ errorMessage() }}
                </div>
              }

              <button 
                type="submit" 
                class="btn btn-primary btn-block"
                [disabled]="isSubmitting() || !isFormValid()">
                @if (isSubmitting()) {
                  <span class="loading-spinner-small"></span>
                  Traitement...
                } @else {
                  ✨ Passer la commande
                }
              </button>
            </form>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .cart-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 3rem var(--spacing-lg);
    }

    .cart-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2.5rem;
      padding-bottom: 1.5rem;
      border-bottom: 2px solid var(--color-border);
    }

    .cart-header h1 {
      font-size: 2.5rem;
      font-weight: 700;
      color: var(--color-text-primary);
    }

    .cart-content {
      display: grid;
      grid-template-columns: 1fr 420px;
      gap: 2rem;
    }

    .cart-items {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }

    .cart-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1.5rem;
      border-radius: var(--radius-lg);
      transition: all var(--transition-normal);
    }

    .cart-item:hover {
      box-shadow: var(--shadow-md);
      transform: translateY(-2px);
    }

    .item-info {
      flex: 1;
    }

    .item-info h3 {
      margin-bottom: var(--spacing-xs);
      font-family: 'Poppins', sans-serif;
      font-weight: 600;
    }

    .item-description {
      color: var(--color-text-secondary);
      font-family: 'Inter', sans-serif;
      font-size: 0.9rem;
      font-weight: 400;
      margin-bottom: var(--spacing-sm);
      line-height: 1.6;
    }

    .item-meta {
      display: flex;
      gap: var(--spacing-md);
      align-items: center;
    }

    .item-price {
      font-weight: 600;
      color: var(--color-primary);
    }

    .stock-badge {
      padding: 0.25rem 0.75rem;
      border-radius: var(--radius-sm);
      font-size: 0.85rem;
      background: #fee2e2;
      color: #dc2626;
      border: 1px solid #fca5a5;
    }

    .stock-badge.in-stock {
      background: #dbeafe;
      color: var(--color-primary);
      border-color: var(--color-primary-light);
    }

    .item-controls {
      display: flex;
      align-items: center;
      gap: var(--spacing-md);
    }

    .quantity-controls {
      display: flex;
      align-items: center;
      gap: var(--spacing-xs);
    }

    .btn-quantity {
      width: 36px;
      height: 36px;
      border: 1.5px solid var(--color-border);
      background: #ffffff;
      color: var(--color-text-primary);
      border-radius: var(--radius-sm);
      cursor: pointer;
      transition: all var(--transition-fast);
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      font-size: 1.1rem;
    }

    .btn-quantity:hover:not(:disabled) {
      background: var(--color-primary-bg);
      border-color: var(--color-primary);
      color: var(--color-primary);
      transform: scale(1.1);
    }

    .btn-quantity:active:not(:disabled) {
      transform: scale(0.95);
    }

    .btn-quantity:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .quantity-input {
      width: 70px;
      text-align: center;
      padding: 0.625rem;
      background: #ffffff;
      border: 1.5px solid var(--color-border);
      border-radius: var(--radius-sm);
      color: var(--color-text-primary);
      font-weight: 600;
      font-size: 0.95rem;
      transition: all var(--transition-fast);
    }

    .quantity-input:focus {
      outline: none;
      border-color: var(--color-primary);
      box-shadow: 0 0 0 3px var(--color-primary-bg);
    }

    .item-total {
      font-size: 1.375rem;
      font-weight: 700;
      color: var(--color-primary);
      min-width: 120px;
      text-align: right;
      font-family: 'Inter', sans-serif;
      letter-spacing: -0.01em;
    }

    .cart-summary {
      position: sticky;
      top: 6rem;
      height: fit-content;
      border-radius: var(--radius-xl);
      overflow: hidden;
    }

    .cart-summary h2 {
      font-size: 1.5rem;
      font-weight: 700;
      margin-bottom: 1.5rem;
      color: var(--color-text-primary);
    }

    .summary-line {
      display: flex;
      justify-content: space-between;
      margin-bottom: 1rem;
      color: var(--color-text-secondary);
      font-size: 1rem;
      font-weight: 500;
    }

    .summary-total {
      display: flex;
      justify-content: space-between;
      margin-top: 1.5rem;
      padding-top: 1.5rem;
      border-top: 2px solid var(--color-border);
      font-size: 1.25rem;
      font-weight: 600;
    }

    .total-price {
      font-size: 2rem;
      font-weight: 800;
      color: var(--color-primary);
      font-family: 'Inter', sans-serif;
      letter-spacing: -0.02em;
    }

    .divider {
      border: none;
      border-top: 1px solid var(--color-border);
      margin: var(--spacing-lg) 0;
    }

    .btn-block {
      width: 100%;
      margin-top: 1.5rem;
      padding: 1.125rem;
      font-size: 1.05rem;
      font-weight: 600;
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-blue);
    }

    .btn-block:hover {
      box-shadow: var(--shadow-blue-lg);
      transform: translateY(-2px);
    }

    .btn-block:active {
      transform: translateY(0);
    }

    .error-message {
      background: #fee2e2;
      border: 1px solid #fca5a5;
      color: #dc2626;
      padding: var(--spacing-sm);
      border-radius: var(--radius-sm);
      margin-bottom: var(--spacing-md);
    }

    .empty-cart {
      text-align: center;
      padding: 4rem var(--spacing-xl);
      background: var(--color-bg-secondary);
      border-radius: var(--radius-xl);
      border: 2px dashed var(--color-border);
    }

    .empty-cart-icon {
      font-size: 5rem;
      margin-bottom: 1.5rem;
      opacity: 0.4;
    }

    .empty-cart h2 {
      font-size: 1.75rem;
      margin-bottom: 0.75rem;
      color: var(--color-text-primary);
    }

    .empty-cart p {
      font-size: 1.05rem;
      color: var(--color-text-secondary);
      margin-bottom: 2rem;
    }

    @media (max-width: 968px) {
      .cart-content {
        grid-template-columns: 1fr;
      }

      .cart-summary {
        position: static;
      }
    }
  `]
})
export class CartPageComponent implements OnInit {
  readonly cartService = inject(CartService);
  private readonly orderApi = inject(OrderApiService);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  readonly isSubmitting = signal(false);
  readonly errorMessage = signal<string | null>(null);

  customerForm = {
    nom: '',
    prenom: '',
    email: this.authService.userEmail || ''
  };

  ngOnInit(): void {
    // Pré-remplit l'email depuis Keycloak si disponible
    if (this.authService.userEmail) {
      this.customerForm.email = this.authService.userEmail;
    }
  }

  updateQuantity(productId: string, quantity: number): void {
    this.cartService.updateQuantity(productId, quantity);
  }

  onQuantityChange(productId: string, event: Event): void {
    const input = event.target as HTMLInputElement;
    const quantity = parseInt(input.value, 10) || 1;
    this.cartService.updateQuantity(productId, quantity);
  }

  removeItem(productId: string): void {
    this.cartService.removeItem(productId);
  }

  isFormValid(): boolean {
    return !!(this.customerForm.nom && this.customerForm.prenom && this.customerForm.email);
  }

  submitOrder(): void {
    if (!this.isFormValid() || this.cartService.isEmpty()) {
      return;
    }

    this.isSubmitting.set(true);
    this.errorMessage.set(null);

    const summary = this.cartService.summary();
    const commandeRequest: CommandeRequest = {
      articleLigneCommandeDtoList: summary.items.map(item => ({
        skucode: item.skuCode,
        prix: item.product.prix,
        quantite: item.quantity
      })),
      nom: this.customerForm.nom,
      prenom: this.customerForm.prenom,
      email: this.customerForm.email
    };

    this.orderApi.createCommande(commandeRequest).subscribe({
      next: (response) => {
        // Succès : vider le panier et rediriger
        this.cartService.clearCart();
        this.router.navigate(['/order-success'], {
          queryParams: { message: response }
        });
      },
      error: (error) => {
        this.isSubmitting.set(false);
        const message = error.userMessage || 
                       error.error?.message || 
                       'Erreur lors de la création de la commande. Veuillez réessayer.';
        this.errorMessage.set(message);
      }
    });
  }
}

