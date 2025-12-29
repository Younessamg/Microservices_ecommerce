/**
 * Composant : Page de succès de commande
 * Affiche la confirmation après création d'une commande
 */

import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-order-success',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="success-container">
      <div class="success-card card">
        <div class="success-icon">✨</div>
        <h1>Commande confirmée !</h1>
        <p class="success-message">
          @if (message) {
            {{ message }}
          } @else {
            Votre commande a été créée avec succès.
          }
        </p>
        <p class="success-info">
          Un email de confirmation vous a été envoyé.
        </p>
        <div class="success-actions">
          <button class="btn btn-primary" routerLink="/products">
            Continuer les achats
          </button>
          <button class="btn btn-secondary" routerLink="/">
            Retour à l'accueil
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .success-container {
      min-height: 80vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: var(--spacing-lg);
    }

    .success-card {
      max-width: 600px;
      text-align: center;
      padding: var(--spacing-xl);
      animation: slideIn 0.5s ease-out;
    }

    @keyframes slideIn {
      from {
        opacity: 0;
        transform: translateY(-20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .success-icon {
      font-size: 5rem;
      margin-bottom: var(--spacing-md);
      animation: bounce 1s ease-in-out;
    }

    @keyframes bounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-10px); }
    }

    .success-card h1 {
      margin-bottom: var(--spacing-md);
      color: var(--color-primary);
    }

    .success-message {
      font-size: 1.2rem;
      color: var(--color-text-secondary);
      margin-bottom: var(--spacing-sm);
    }

    .success-info {
      color: var(--color-text-muted);
      margin-bottom: var(--spacing-xl);
    }

    .success-actions {
      display: flex;
      gap: var(--spacing-md);
      justify-content: center;
      flex-wrap: wrap;
    }
  `]
})
export class OrderSuccessComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  message: string | null = null;

  ngOnInit(): void {
    this.message = this.route.snapshot.queryParams['message'] || null;
  }
}

