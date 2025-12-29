import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-order',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>🛍️ Votre panier</h2>

    <div *ngFor="let item of cartService.cartItems()">
      <p>
        {{ item.libelle }} —
        {{ item.quantite }} × {{ item.prix | currency:'EUR' }}
      </p>
    </div>

    <hr />

    <p><strong>Total :</strong> {{ cartService.totalPrice() | currency:'EUR' }}</p>
  `
})
export class OrderComponent {
  cartService = inject(CartService);
}
