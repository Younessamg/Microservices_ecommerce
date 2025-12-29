import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="login-container">
      <div class="login-card">
        <div class="logo">
          <span class="logo-icon">🛒</span>
          <h1>Micro-Achat</h1>
        </div>
        <p class="subtitle">Système de gestion des commandes</p>
        
        @if (isLoading()) {
          <div class="loading">
            <div class="spinner"></div>
            <p>Connexion en cours...</p>
          </div>
        } @else {
          <button class="login-btn" (click)="login()">
            <span class="btn-icon">🔐</span>
            Se connecter avec Keycloak
          </button>
          
          <p class="info">
            Connectez-vous pour accéder aux produits et passer vos commandes.
          </p>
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
      background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
    }
    
    .login-card {
      background: rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 20px;
      padding: 3rem;
      text-align: center;
      max-width: 400px;
      width: 90%;
    }
    
    .logo {
      margin-bottom: 1rem;
    }
    
    .logo-icon {
      font-size: 3rem;
    }
    
    h1 {
      color: #fff;
      font-size: 2rem;
      margin: 0.5rem 0;
      font-weight: 600;
    }
    
    .subtitle {
      color: rgba(255, 255, 255, 0.7);
      margin-bottom: 2rem;
    }
    
    .login-btn {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: none;
      padding: 1rem 2rem;
      font-size: 1rem;
      border-radius: 50px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      width: 100%;
      transition: transform 0.2s, box-shadow 0.2s;
    }
    
    .login-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 30px rgba(102, 126, 234, 0.4);
    }
    
    .btn-icon {
      font-size: 1.2rem;
    }
    
    .info {
      color: rgba(255, 255, 255, 0.5);
      font-size: 0.85rem;
      margin-top: 2rem;
    }
    
    .loading {
      padding: 2rem 0;
    }
    
    .loading p {
      color: rgba(255, 255, 255, 0.7);
      margin-top: 1rem;
    }
    
    .spinner {
      width: 40px;
      height: 40px;
      border: 3px solid rgba(255, 255, 255, 0.2);
      border-top-color: #667eea;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin: 0 auto;
    }
    
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
  `]
})
export class LoginComponent implements OnInit {
  private authService = inject(AuthService);
  private router = inject(Router);

  isLoading = signal(false);

  ngOnInit(): void {
    // Check if we're in the middle of an OAuth callback
    const hasOAuthCode = window.location.search.includes('code=');
    if (hasOAuthCode) {
      this.isLoading.set(true);
    }

    // If already logged in, redirect to products
    if (this.authService.isLoggedIn) {
      this.router.navigate(['/products']);
    }
  }

  login(): void {
    this.authService.login();
  }
}
