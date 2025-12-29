/**
 * Composant : Page d'accueil
 * Point d'entrée de l'application avec navigation
 */

import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../../core/services/cart.service';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="home-container">
      <div class="hero-section">
        <div class="hero-content">
          <h1 class="hero-title">
            <span class="gradient-text">Micro-Achat</span>
          </h1>
          <p class="hero-subtitle">
            Plateforme e-commerce moderne avec architecture microservices
          </p>
          <div class="hero-actions">
            <button class="btn btn-primary btn-large" routerLink="/products">
              🛍️ Découvrir les produits
            </button>
            @if (!cartService.isEmpty()) {
              <button class="btn btn-secondary btn-large" routerLink="/cart">
                🛒 Voir le panier ({{ cartService.totalItems() }})
              </button>
            }
          </div>
        </div>
        <div class="hero-visual">
          <div class="floating-card card">
            <div class="card-glow"></div>
            <span class="card-icon">📦</span>
          </div>
        </div>
      </div>

      <div class="features-section">
        <h2>Fonctionnalités</h2>
        <div class="features-grid">
          <div class="feature-card card">
            <div class="feature-icon">🛍️</div>
            <h3>Catalogue Produits</h3>
            <p>Parcourez notre sélection de produits premium</p>
            <button class="btn btn-secondary" routerLink="/products">
              Voir le catalogue
            </button>
          </div>
          <div class="feature-card card">
            <div class="feature-icon">🛒</div>
            <h3>Panier Intelligent</h3>
            <p>Gérez vos articles et passez commande en toute simplicité</p>
            <button class="btn btn-secondary" routerLink="/cart">
              Mon panier
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .home-container {
      min-height: 100vh;
      padding: 4rem var(--spacing-lg);
      background: linear-gradient(180deg, #ffffff 0%, var(--color-bg-secondary) 100%);
    }

    .hero-section {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4rem;
      align-items: center;
      margin-bottom: var(--spacing-2xl);
      min-height: 70vh;
      max-width: 1400px;
      margin-left: auto;
      margin-right: auto;
    }

    .hero-content {
      z-index: 1;
    }

    .hero-title {
      font-size: 4.5rem;
      margin-bottom: 1.5rem;
      line-height: 1.1;
      font-family: 'Poppins', sans-serif;
    }

    .gradient-text {
      color: var(--color-primary);
      font-weight: 800;
      letter-spacing: -0.04em;
      background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-light) 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    @keyframes gradient-shift {
      0%, 100% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
    }

    .hero-subtitle {
      font-size: 1.375rem;
      color: var(--color-text-secondary);
      margin-bottom: 2.5rem;
      font-family: 'Inter', sans-serif;
      font-weight: 400;
      line-height: 1.7;
      max-width: 90%;
    }

    .hero-actions {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .btn-large {
      padding: 1.125rem 2.5rem;
      font-size: 1.125rem;
      font-weight: 600;
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-blue-lg);
    }

    .btn-large:hover {
      transform: translateY(-3px);
      box-shadow: var(--shadow-blue-xl);
    }

    .hero-visual {
      display: flex;
      justify-content: center;
      align-items: center;
      position: relative;
    }

    .floating-card {
      width: 300px;
      height: 300px;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      animation: float 3s ease-in-out infinite;
    }

    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-20px); }
    }

    .card-glow {
      position: absolute;
      inset: -2px;
      background: var(--color-primary);
      border-radius: var(--radius-lg);
      opacity: 0.1;
      filter: blur(20px);
      z-index: -1;
      animation: pulse-glow 2s ease-in-out infinite;
    }

    @keyframes pulse-glow {
      0%, 100% { opacity: 0.5; }
      50% { opacity: 0.8; }
    }

    .card-icon {
      font-size: 6rem;
      opacity: 0.9;
    }

    .features-section {
      margin-top: var(--spacing-xl);
    }

    .features-section h2 {
      text-align: center;
      margin-bottom: var(--spacing-xl);
    }

    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: var(--spacing-lg);
    }

    .feature-card {
      text-align: center;
      padding: var(--spacing-xl);
    }

    .feature-icon {
      font-size: 4rem;
      margin-bottom: var(--spacing-md);
    }

    .feature-card h3 {
      margin-bottom: var(--spacing-sm);
      font-family: 'Poppins', sans-serif;
      font-weight: 600;
    }

    .feature-card p {
      margin-bottom: var(--spacing-md);
      color: var(--color-text-secondary);
      font-family: 'Inter', sans-serif;
      font-weight: 400;
      line-height: 1.6;
    }

    @media (max-width: 968px) {
      .hero-section {
        grid-template-columns: 1fr;
        text-align: center;
      }

      .hero-title {
        font-size: 2.5rem;
      }

      .floating-card {
        width: 200px;
        height: 200px;
      }
    }
  `]
})
export class HomePageComponent {
  readonly cartService = inject(CartService);
}

