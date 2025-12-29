import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-order-success',
    standalone: true,
    imports: [RouterLink],
    template: `
    <div class="success-container">
      <div class="success-card">
        <div class="success-icon">✅</div>
        <h1>Commande confirmée !</h1>
        <p>Votre commande a été établie avec succès.</p>
        <p class="email-info">📧 Un email de confirmation a été envoyé à votre adresse email avec les détails de votre commande.</p>
        
        <a routerLink="/products" class="continue-btn">
          Continuer vos achats
        </a>
      </div>
    </div>
  `,
    styles: [`
    .success-container {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
      padding: 2rem;
    }

    .success-card {
      background: rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 20px;
      padding: 3rem;
      text-align: center;
      max-width: 500px;
    }

    .success-icon {
      font-size: 4rem;
      margin-bottom: 1rem;
    }

    h1 {
      color: #4ade80;
      margin: 0 0 1rem;
      font-size: 1.8rem;
    }

    p {
      color: rgba(255, 255, 255, 0.8);
      margin: 0 0 1rem;
    }

    .email-info {
      background: rgba(102, 126, 234, 0.1);
      border: 1px solid rgba(102, 126, 234, 0.3);
      border-radius: 10px;
      padding: 1rem;
      color: rgba(255, 255, 255, 0.9);
      font-size: 0.9rem;
      margin: 1.5rem 0;
    }

    .continue-btn {
      display: inline-block;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      text-decoration: none;
      padding: 1rem 2rem;
      border-radius: 50px;
      font-size: 1rem;
      transition: transform 0.2s;
    }

    .continue-btn:hover {
      transform: translateY(-2px);
    }
  `]
})
export class OrderSuccessComponent { }
