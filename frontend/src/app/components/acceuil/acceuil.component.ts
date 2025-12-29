import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CatalogService, CatalogueItem } from '../../services/catalog.service';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../auth/auth.service';

interface CatalogueProduct {
  skuCode: string;
  libelle: string;
  description: string;
  prix: number;
  quantite: number;
}

@Component({
  selector: 'app-acceuil',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="acceuil-container">

      <!-- HEADER -->
      <header class="header">
        <div class="header-left">
          <h1>🛒 Micro-Achat</h1>
          <p class="subtitle">Catalogue des produits disponibles</p>
        </div>

        <div class="header-actions">
          <input
            type="text"
            placeholder="🔍 Rechercher un produit..."
            class="search-input"
            (input)="search.set($any($event.target).value)"
          />

          <select class="sort-select" (change)="sort.set($any($event.target).value)">
            <option value="default">Tri par défaut</option>
            <option value="price-asc">Prix croissant</option>
            <option value="price-desc">Prix décroissant</option>
          </select>

          <a routerLink="/order" class="cart-link">
            🛍️ {{ cartService.itemCount() }}
          </a>

          <button *ngIf="authService.isLoggedIn"
                  class="logout-btn"
                  (click)="logout()">
            Déconnexion
          </button>
        </div>
      </header>

      <!-- LOADING -->
      @if (loading()) {
        <div class="loading">
          <div class="spinner"></div>
          <p>Chargement du catalogue…</p>
        </div>
      }

      <!-- ERROR -->
      @else if (error()) {
        <div class="error">
          <p>{{ error() }}</p>
          <button (click)="loadProducts()">Réessayer</button>
        </div>
      }

      <!-- PRODUCTS -->
      @else {
        <div class="products-grid">
          @for (product of filteredProducts(); track product.skuCode) {
            <div class="product-card">

              <span class="stock-badge"
                    [class.ok]="product.quantite > 10"
                    [class.low]="product.quantite > 0 && product.quantite <= 10"
                    [class.out]="product.quantite === 0">
                {{
                  product.quantite === 0 ? 'Rupture' :
                  product.quantite <= 10 ? 'Stock faible' :
                  'Disponible'
                }}
              </span>

              <div class="product-image">📦</div>

              <h3>{{ product.libelle }}</h3>
              <p class="description">{{ product.description }}</p>

              <div class="price">
                {{ product.prix | currency:'EUR' }}
              </div>

              <div class="quantite">
                {{ product.quantite }}
              </div>
              <button
                class="add-btn"
                [disabled]="product.quantite === 0"
                (click)="addToCart(product)">
                Ajouter au panier
              </button>
            </div>
          }

          @empty {
            <p class="no-products">Aucun produit trouvé</p>
          }
        </div>
      }
    </div>
  `,
  styles: [`
    .acceuil-container {
      padding: 2rem;
      background: linear-gradient(135deg, #0f172a, #020617);
      min-height: 100vh;
      color: white;
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 1rem;
      margin-bottom: 2rem;
    }

    .header-actions {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
      align-items: center;
    }

    .search-input, .sort-select {
      padding: 0.6rem 1rem;
      border-radius: 8px;
      border: none;
      outline: none;
    }

    .products-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
      gap: 1.5rem;
    }

    .product-card {
      background: rgba(255,255,255,0.05);
      padding: 1.5rem;
      border-radius: 16px;
      position: relative;
      transition: transform 0.2s, box-shadow 0.2s;
    }

    .product-card:hover {
      transform: translateY(-6px);
      box-shadow: 0 12px 30px rgba(0,0,0,0.4);
    }

    .stock-badge {
      position: absolute;
      top: 12px;
      right: 12px;
      padding: 0.3rem 0.7rem;
      border-radius: 20px;
      font-size: 0.75rem;
    }

    .stock-badge.ok { background: #16a34a; }
    .stock-badge.low { background: #f59e0b; }
    .stock-badge.out { background: #dc2626; }

    .product-image {
      font-size: 3rem;
      margin-bottom: 1rem;
      text-align: center;
    }

    .description {
      opacity: 0.7;
      font-size: 0.9rem;
      margin: 0.5rem 0 1rem;
    }

    .price {
      font-size: 1.4rem;
      font-weight: bold;
      color: #60a5fa;
      margin-bottom: 1rem;
    }

    .add-btn {
      width: 100%;
      padding: 0.7rem;
      border-radius: 10px;
      border: none;
      background: #6366f1;
      color: white;
      font-weight: 600;
      cursor: pointer;
    }

    .add-btn:disabled {
      background: #334155;
      cursor: not-allowed;
    }

    .loading, .error, .no-products {
      text-align: center;
      margin-top: 4rem;
    }
  `]
})
export class AcceuilComponent implements OnInit {

  private catalogService = inject(CatalogService);
  cartService = inject(CartService);
  authService = inject(AuthService);

  products = signal<CatalogueProduct[]>([]);
  search = signal('');
  sort = signal('default');

  loading = signal(true);
  error = signal<string | null>(null);

  filteredProducts = computed(() => {
    let data = [...this.products()];

    if (this.search()) {
      data = data.filter(p =>
        p.libelle.toLowerCase().includes(this.search().toLowerCase())
      );
    }

    if (this.sort() === 'price-asc') {
      data.sort((a, b) => a.prix - b.prix);
    }
    if (this.sort() === 'price-desc') {
      data.sort((a, b) => b.prix - a.prix);
    }

    return data;
  });

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading.set(true);
    this.error.set(null);

    this.catalogService.getAllCatalogueItems().subscribe({
      next: items => {
        this.products.set(items.map(i => ({
          skuCode: i.skuCode,
          libelle: this.skuToLabel(i.skuCode),
          description: 'Produit disponible dans le catalogue',
          prix: i.prix,
          quantite: i.quantite
        })));
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Erreur lors du chargement du catalogue');
        this.loading.set(false);
      }
    });
  }

  addToCart(product: CatalogueProduct): void {
    this.cartService.addToCart({
      id: product.skuCode,
      libelle: product.libelle,
      description: product.description,
      prix: product.prix,
      quantite: 1
    });
  }

  logout(): void {
    this.authService.logout();
  }

  private skuToLabel(sku: string): string {
    return sku.replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
  }
}
