/**
 * Composant : Page de connexion
 * Redirige vers Keycloak pour l'authentification
 */

import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../../../auth/auth.service';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="login-container">
      <div class="login-card card">
        <div class="login-header">
          <h1>🔐 Connexion</h1>
          <p>Connectez-vous pour accéder à la plateforme</p>
        </div>
        
        @if (isLoading) {
          <div class="loading-container">
            <div class="loading-spinner"></div>
            <p>Redirection vers Keycloak...</p>
          </div>
        } @else {
          <div class="login-content">
          <button 
            class="btn btn-primary btn-large"
            (click)="login()"
            [disabled]="isLoading">
            Se connecter avec Keycloak
          </button>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .login-container {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: var(--spacing-lg);
    }

    .login-card {
      max-width: 500px;
      width: 100%;
      padding: var(--spacing-xl);
      text-align: center;
    }

    .login-header {
      margin-bottom: var(--spacing-xl);
    }

    .login-header h1 {
      margin-bottom: var(--spacing-sm);
    }

    .login-header p {
      color: var(--color-text-secondary);
    }

    .btn-large {
      width: 100%;
      padding: var(--spacing-md);
      font-size: 1.1rem;
    }

    .loading-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: var(--spacing-md);
      padding: var(--spacing-xl);
    }
  `]
})
export class LoginPageComponent implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  
  isLoading = false;

  ngOnInit(): void {
    // Si déjà connecté, rediriger vers l'accueil
    if (this.authService.isLoggedIn) {
      this.router.navigate(['/']);
    }
  }

  login(): void {
    this.isLoading = true;
    this.authService.login();
  }
}

