import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../core/services/cart.service';
import { Produit } from '../../core/models/product.model';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="products-container">
      <header class="header">
        <div class="header-left">
          <h1>🛒 Nos Produits</h1>
        </div>
        <div class="header-center" *ngIf="authService.isLoggedIn">
          <div class="user-info">
            <span class="user-icon">👤</span>
            <span class="user-name">{{ authService.userName }}</span>
            <span class="user-email">{{ authService.userEmail }}</span>
          </div>
        </div>
        <div class="header-right">
          <a routerLink="/cart" class="cart-link">
            <span class="cart-icon">🛍️</span>
            <span class="cart-count">{{ cartService.totalItems() }}</span>
            Panier
          </a>
          <button *ngIf="authService.isLoggedIn" class="logout-btn" (click)="logout()">Se déconnecter</button>
        </div>
      </header>

      @if (loading()) {
        <div class="loading">
          <div class="spinner"></div>
          <p>Chargement des produits...</p>
        </div>
      } @else if (error()) {
        <div class="error">
          <p>❌ {{ error() }}</p>
          <button (click)="loadProducts()">Réessayer</button>
        </div>
      } @else {
        <div class="products-grid">
          @for (product of products(); track product.id) {
            <div class="product-card">
              <div class="product-icon">📦</div>
              <h3>{{ product.libelle }}</h3>
              <p class="description">{{ product.description }}</p>
              <p class="price">{{ product.prix | currency:'EUR':'symbol':'1.2-2' }}</p>
              <button class="add-btn" (click)="addToCart(product)">
                Ajouter au panier
              </button>
            </div>
          } @empty {
            <p class="no-products">Aucun produit disponible</p>
          }
        </div>
      }
    </div>
  `,
  styles: [`
    .products-container {
      min-height: 100vh;
      padding: 2rem;
      background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
      padding-bottom: 1rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      gap: 1rem;
    }

    .header-left {
      flex: 1;
    }
    .header-center {
      flex: 2;
      display: flex;
      justify-content: center;
      align-items: center;
    }
    .header-right {
      flex: 1;
      display: flex;
      align-items: center;
      gap: 1rem;
      justify-content: flex-end;
    }
    .user-info {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      background: rgba(255,255,255,0.08);
      border-radius: 20px;
      padding: 0.5rem 1rem;
      color: #fff;
      font-size: 1rem;
    }
    .user-icon {
      font-size: 1.2rem;
    }
    .user-name {
      font-weight: 600;
    }
    .user-email {
      font-size: 0.95rem;
      color: #b3b3b3;
      margin-left: 0.5rem;
    }
    .logout-btn {
      background: linear-gradient(135deg, #ff5858 0%, #f09819 100%);
      color: white;
      border: none;
      padding: 0.6rem 1.2rem;
      font-size: 1rem;
      border-radius: 50px;
      cursor: pointer;
      transition: background 0.2s;
    }
    .logout-btn:hover {
      background: linear-gradient(135deg, #f09819 0%, #ff5858 100%);
    }
    h1 {
      color: white;
      margin: 0;
      font-size: 1.8rem;
    }
    .cart-link {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      background: rgba(102, 126, 234, 0.2);
      color: white;
      text-decoration: none;
      padding: 0.75rem 1.5rem;
      border-radius: 50px;
      transition: background 0.2s;
    }
    .cart-link:hover {
      background: rgba(102, 126, 234, 0.4);
    }
    .cart-count {
      background: #667eea;
      padding: 0.2rem 0.6rem;
      border-radius: 20px;
      font-size: 0.85rem;
    }

    .products-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 1.5rem;
    }

    .product-card {
      background: rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 16px;
      padding: 1.5rem;
      transition: transform 0.2s, box-shadow 0.2s;
    }

    .product-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    }

    .product-icon {
      font-size: 2.5rem;
      margin-bottom: 1rem;
    }

    h3 {
      color: white;
      margin: 0 0 0.5rem;
      font-size: 1.2rem;
    }

    .description {
      color: rgba(255, 255, 255, 0.6);
      font-size: 0.9rem;
      margin-bottom: 1rem;
    }

    .price {
      color: #667eea;
      font-size: 1.4rem;
      font-weight: 700;
      margin-bottom: 1rem;
    }

    .add-btn {
      width: 100%;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: none;
      padding: 0.75rem;
      font-size: 0.95rem;
      border-radius: 10px;
      cursor: pointer;
      transition: transform 0.2s;
    }

    .add-btn:hover {
      transform: scale(1.02);
    }

    .loading, .error {
      text-align: center;
      color: white;
      padding: 3rem;
    }

    .spinner {
      width: 40px;
      height: 40px;
      border: 3px solid rgba(255, 255, 255, 0.2);
      border-top-color: #667eea;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin: 0 auto 1rem;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    .error button {
      background: #667eea;
      color: white;
      border: none;
      padding: 0.75rem 1.5rem;
      border-radius: 8px;
      cursor: pointer;
      margin-top: 1rem;
    }

    .no-products {
      color: rgba(255, 255, 255, 0.5);
      text-align: center;
      grid-column: 1 / -1;
      padding: 3rem;
    }
  `]
})
export class ProductsComponent implements OnInit {
  private productService = inject(ProductService);
  cartService = inject(CartService);
  authService = inject(AuthService);

  products = signal<Produit[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading.set(true);
    this.error.set(null);

    this.productService.getProducts().subscribe({
      next: (products) => {
        console.log('Products received:', products);
        console.log('Products count:', products?.length);
        this.products.set(products);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error loading products:', err);
        this.error.set('Erreur lors du chargement des produits. Vérifiez que le backend est démarré.');
        this.loading.set(false);
      }
    });
  }

  addToCart(product: Produit): void {
    // Génère un SKU code à partir du libellé (simplifié)
    const skuCode = product.libelle.toLowerCase().replace(/\s+/g, '-');
    this.cartService.addItem(product, skuCode, 1);
  }

  logout(): void {
    this.authService.logout();
  }
}
