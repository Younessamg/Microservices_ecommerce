/**
 * Composant : Liste des produits
 * Affiche tous les produits disponibles avec design moderne
 */

import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductApiService } from '../../../../core/services/api/product-api.service';
import { CartService } from '../../../../core/services/cart.service';
import { Produit } from '../../../../core/models/product.model';
import { createLoadingState, setLoading, setSuccess, setError, LoadingState } from '../../../../core/utils/loading-state';

@Component({
  selector: 'app-products-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="products-container">
      <div class="products-header">
        <h1>🛍️ Catalogue Produits</h1>
        <p class="subtitle">Découvrez notre sélection premium</p>
      </div>

      <!-- Loading State -->
      @if (state().loading) {
        <div class="loading-container">
          <div class="loading-spinner"></div>
          <p>Chargement des produits...</p>
        </div>
      }

      <!-- Error State -->
      @if (state().error) {
        <div class="error-container">
          <div class="error-card">
            <span class="error-icon">⚠️</span>
            <h3>Erreur de chargement</h3>
            <p>{{ state().error }}</p>
            <button class="btn btn-primary" (click)="loadProducts()">Réessayer</button>
          </div>
        </div>
      }

      <!-- Products Grid -->
      @if (state().data && !state().loading) {
        <div class="products-grid">
          @for (product of state().data; track product.id) {
            <div class="product-card card">
              <div class="product-image">
                <div class="product-placeholder">📦</div>
              </div>
              <div class="product-info">
                <h3 class="product-title">{{ product.libelle }}</h3>
                <p class="product-description">{{ product.description }}</p>
                <div class="product-footer">
                  <span class="product-price">{{ product.prix | number:'1.2-2' }} €</span>
                  <div class="product-actions">
                    <button 
                      class="btn btn-primary"
                      (click)="addToCart(product)"
                      [disabled]="isAdding()">
                      @if (isAdding()) {
                        <span class="loading-spinner-small"></span>
                      } @else {
                        🛒 Ajouter
                      }
                    </button>
                  </div>
                </div>
              </div>
            </div>
          } @empty {
            <div class="empty-state">
              <p>Aucun produit disponible pour le moment.</p>
            </div>
          }
        </div>
      }
    </div>
  `,
  styles: [`
    .products-container {
      padding: 3rem var(--spacing-lg);
      max-width: 1400px;
      margin: 0 auto;
    }

    .products-header {
      text-align: center;
      margin-bottom: var(--spacing-2xl);
      padding-bottom: 2rem;
    }

    .products-header h1 {
      font-size: 2.75rem;
      margin-bottom: 1rem;
    }

    .products-header h1 {
      margin-bottom: var(--spacing-sm);
      font-family: 'Poppins', sans-serif;
    }

    .subtitle {
      color: var(--color-text-secondary);
      font-family: 'Inter', sans-serif;
      font-size: 1.1rem;
      font-weight: 400;
    }

    .products-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 2rem;
      margin-top: var(--spacing-xl);
    }

    @media (min-width: 1400px) {
      .products-grid {
        grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      }
    }

    .product-card {
      display: flex;
      flex-direction: column;
      transition: all var(--transition-normal);
      cursor: pointer;
      height: 100%;
      border-radius: var(--radius-lg);
      overflow: hidden;
    }

    .product-card:hover {
      transform: translateY(-8px);
    }

    .product-card:hover .product-image {
      transform: scale(1.05);
    }

    .product-image {
      width: 100%;
      height: 240px;
      background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-medium) 50%, var(--color-primary-light) 100%);
      border-radius: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      position: relative;
      transition: transform var(--transition-slow);
    }

    .product-image::before {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.1) 100%);
      opacity: 0;
      transition: opacity var(--transition-normal);
    }

    .product-card:hover .product-image::before {
      opacity: 1;
    }

    .product-placeholder {
      font-size: 4rem;
      opacity: 0.8;
    }

    .product-info {
      padding: 1.5rem;
      flex: 1;
      display: flex;
      flex-direction: column;
      background: #ffffff;
    }

    .product-title {
      font-size: 1.25rem;
      margin-bottom: 0.5rem;
      color: var(--color-text-primary);
      font-family: 'Poppins', sans-serif;
      font-weight: 600;
      line-height: 1.4;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .product-description {
      color: var(--color-text-secondary);
      font-family: 'Inter', sans-serif;
      font-size: 0.875rem;
      font-weight: 400;
      margin-bottom: 1.25rem;
      flex: 1;
      line-height: 1.6;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .product-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: auto;
      padding-top: 1rem;
      border-top: 1px solid var(--color-border-light);
    }

    .product-price {
      font-size: 1.75rem;
      font-weight: 700;
      color: var(--color-primary);
      font-family: 'Inter', sans-serif;
      letter-spacing: -0.02em;
    }

    .product-actions {
      display: flex;
      gap: var(--spacing-xs);
    }

    .product-actions .btn {
      padding: 0.75rem 1.5rem;
      font-size: 0.9rem;
      border-radius: var(--radius-md);
      font-weight: 600;
      min-width: 120px;
    }

    .product-actions .btn:hover {
      transform: translateY(-2px);
    }

    .loading-container,
    .error-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 400px;
      flex-direction: column;
      gap: var(--spacing-md);
    }

    .error-card {
      background: rgba(236, 72, 153, 0.1);
      border: 1px solid var(--color-neon-pink);
      border-radius: var(--radius-lg);
      padding: var(--spacing-xl);
      text-align: center;
      max-width: 500px;
    }

    .error-icon {
      font-size: 3rem;
      display: block;
      margin-bottom: var(--spacing-sm);
    }

    .empty-state {
      grid-column: 1 / -1;
      text-align: center;
      padding: var(--spacing-xl);
      color: var(--color-text-muted);
    }

    .loading-spinner-small {
      width: 16px;
      height: 16px;
      border: 2px solid rgba(255, 255, 255, 0.2);
      border-top-color: white;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
      display: inline-block;
    }

    @media (max-width: 768px) {
      .products-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class ProductsListComponent implements OnInit {
  private readonly productApi = inject(ProductApiService);
  private readonly cartService = inject(CartService);

  readonly state = signal<LoadingState<Produit[]>>(createLoadingState());
  readonly isAdding = signal(false);

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.state.set(setLoading(this.state()));

    this.productApi.getAllProduits().subscribe({
      next: (products) => {
        this.state.set(setSuccess(this.state(), products));
      },
      error: (error) => {
        const errorMessage = error.userMessage || 'Erreur lors du chargement des produits';
        this.state.set(setError(this.state(), errorMessage));
      }
    });
  }

  addToCart(product: Produit): void {
    this.isAdding.set(true);

    // Génère un SKU code à partir du libellé (simplifié)
    const skuCode = product.libelle.toLowerCase().replace(/\s+/g, '-');

    // Ajoute au panier
    this.cartService.addItem(product, skuCode, 1);

    // Animation de feedback
    setTimeout(() => {
      this.isAdding.set(false);
    }, 500);
  }
}

