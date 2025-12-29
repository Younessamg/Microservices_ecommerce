import { Component, inject, OnInit, computed } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from './auth/auth.service';
import { CartService } from './core/services/cart.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  template: `
    @if (authService.isLoggedIn) {
      <nav class="navbar">
        <div class="navbar-container">
          <div class="nav-left">
            <a routerLink="/" class="nav-brand">
              <div class="brand-icon-wrapper">
                <span class="brand-icon">🛒</span>
              </div>
              <span class="brand-text">Micro-Achat</span>
            </a>
          </div>
          <div class="nav-center">
            <a routerLink="/products" class="nav-link" routerLinkActive="active" [routerLinkActiveOptions]="{exact: false}">
              <span class="nav-link-icon">📦</span>
              <span class="nav-link-text">Produits</span>
            </a>
            @if (!cartService.isEmpty()) {
              <a routerLink="/cart" class="nav-link cart-link" routerLinkActive="active">
                <span class="nav-link-icon">🛒</span>
                <span class="nav-link-text">Panier</span>
                <span class="cart-badge">{{ cartService.totalItems() }}</span>
              </a>
            }
          </div>
          <div class="nav-right">
            <div class="user-info">
              <div class="user-avatar">
                <span class="user-icon">👤</span>
              </div>
              <div class="user-details">
                <span class="user-name">{{ authService.userName }}</span>
              </div>
            </div>
            <button class="btn-logout" (click)="logout()" title="Déconnexion">
              <span class="logout-icon">🚪</span>
              <span class="logout-text">Déconnexion</span>
            </button>
          </div>
        </div>
      </nav>
    }
    <main class="main-content">
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [`
    :host {
      display: block;
      min-height: 100vh;
    }
    
    .navbar {
      background: #ffffff;
      border-bottom: 1px solid var(--color-border);
      position: sticky;
      top: 0;
      z-index: 1000;
      box-shadow: var(--shadow-sm);
      backdrop-filter: blur(10px);
    }

    .navbar-container {
      max-width: 1400px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem 2rem;
      gap: var(--spacing-lg);
    }
    
    .nav-left {
      display: flex;
      align-items: center;
      flex-shrink: 0;
    }

    .nav-brand {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      text-decoration: none;
      color: var(--color-text-primary);
      font-family: 'Poppins', sans-serif;
      font-size: 1.4rem;
      font-weight: 700;
      letter-spacing: -0.02em;
      transition: all var(--transition-fast);
      padding: 0.5rem;
      border-radius: var(--radius-md);
    }

    .nav-brand:hover {
      transform: translateY(-1px);
    }

    .brand-icon-wrapper {
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--color-primary-bg);
      border-radius: var(--radius-md);
      transition: all var(--transition-fast);
    }

    .nav-brand:hover .brand-icon-wrapper {
      background: var(--color-primary);
      transform: scale(1.05);
    }

    .brand-icon {
      font-size: 1.5rem;
      transition: transform var(--transition-fast);
    }

    .nav-brand:hover .brand-icon {
      transform: rotate(-5deg);
    }

    .brand-text {
      background: linear-gradient(135deg, var(--color-primary), var(--color-primary-light));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .nav-center {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      flex: 1;
      justify-content: center;
    }

    .nav-link {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: var(--color-text-secondary);
      text-decoration: none;
      padding: 0.75rem 1.25rem;
      border-radius: var(--radius-md);
      font-family: 'Inter', sans-serif;
      font-weight: 500;
      font-size: 0.95rem;
      transition: all var(--transition-fast);
      position: relative;
      white-space: nowrap;
    }

    .nav-link-icon {
      font-size: 1.1rem;
      transition: transform var(--transition-fast);
    }

    .nav-link-text {
      transition: color var(--transition-fast);
    }

    .nav-link:hover {
      color: var(--color-primary);
      background: var(--color-primary-bg);
    }

    .nav-link:hover .nav-link-icon {
      transform: scale(1.1);
    }

    .nav-link.active {
      color: var(--color-primary);
      background: var(--color-primary-bg);
      font-weight: 600;
    }

    .nav-link.active::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 60%;
      height: 2px;
      background: var(--color-primary);
      border-radius: 2px;
    }

    .cart-link {
      position: relative;
    }

    .cart-badge {
      background: var(--color-primary);
      color: white;
      padding: 0.15rem 0.5rem;
      border-radius: 12px;
      font-family: 'Inter', sans-serif;
      font-size: 0.75rem;
      font-weight: 600;
      min-width: 22px;
      text-align: center;
      line-height: 1.4;
      box-shadow: 0 2px 4px rgba(30, 64, 175, 0.2);
    }
    
    .nav-right {
      display: flex;
      align-items: center;
      gap: var(--spacing-md);
      flex-shrink: 0;
    }

    .user-info {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.5rem 1rem;
      background: var(--color-bg-secondary);
      border-radius: var(--radius-lg);
      border: 1px solid var(--color-border);
      transition: all var(--transition-fast);
    }

    .user-info:hover {
      background: var(--color-primary-bg);
      border-color: var(--color-border-primary);
    }

    .user-avatar {
      width: 36px;
      height: 36px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--color-primary);
      border-radius: 50%;
      color: white;
    }

    .user-icon {
      font-size: 1.1rem;
    }

    .user-details {
      display: flex;
      flex-direction: column;
    }

    .user-name {
      color: var(--color-text-primary);
      font-family: 'Inter', sans-serif;
      font-weight: 600;
      font-size: 0.9rem;
    }

    .btn-logout {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.75rem 1.25rem;
      background: transparent;
      border: 1.5px solid var(--color-border-dark);
      border-radius: var(--radius-md);
      color: var(--color-text-secondary);
      font-family: 'Inter', sans-serif;
      font-weight: 500;
      font-size: 0.9rem;
      cursor: pointer;
      transition: all var(--transition-fast);
    }

    .btn-logout:hover {
      background: #fee2e2;
      border-color: #fca5a5;
      color: #dc2626;
      transform: translateY(-1px);
      box-shadow: var(--shadow-sm);
    }

    .logout-icon {
      font-size: 1rem;
    }

    .logout-text {
      @media (max-width: 768px) {
        display: none;
      }
    }

    .main-content {
      min-height: calc(100vh - 80px);
    }

    @media (max-width: 968px) {
      .navbar-container {
        padding: 1rem 1.5rem;
        gap: var(--spacing-md);
      }

      .nav-center {
        gap: 0.25rem;
      }

      .nav-link {
        padding: 0.6rem 1rem;
        font-size: 0.9rem;
      }

      .nav-link-text {
        display: none;
      }

      .nav-link-icon {
        font-size: 1.2rem;
      }

      .user-details {
        display: none;
      }

      .brand-text {
        font-size: 1.2rem;
      }
    }

    @media (max-width: 640px) {
      .navbar-container {
        padding: 0.75rem 1rem;
        flex-wrap: wrap;
      }

      .nav-center {
        order: 3;
        width: 100%;
        justify-content: space-around;
        padding-top: 0.5rem;
        border-top: 1px solid var(--color-border);
        margin-top: 0.5rem;
      }

      .nav-brand .brand-text {
        display: none;
      }

      .brand-icon-wrapper {
        width: 36px;
        height: 36px;
      }
    }
  `]
})
export class App implements OnInit {
  readonly authService = inject(AuthService);
  readonly cartService = inject(CartService);
  private readonly router = inject(Router);

  ngOnInit(): void {
    // Vérifie si l'utilisateur est connecté au chargement
    if (!this.authService.isLoggedIn && this.router.url !== '/login') {
      this.router.navigate(['/login']);
    }
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
