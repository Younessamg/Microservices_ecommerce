import { Injectable, signal, computed } from '@angular/core';

export interface CartItem {
  id: string;
  libelle: string;
  description: string;
  prix: number;
  quantite: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {

  // État du panier
  private items = signal<CartItem[]>([]);

  // Exposition en lecture seule
  readonly cartItems = this.items.asReadonly();

  // Nombre total d’articles dans le panier
  readonly itemCount = computed(() =>
    this.items().reduce((total, item) => total + item.quantite, 0)
  );

  // Total du panier
  readonly totalPrice = computed(() =>
    this.items().reduce((total, item) => total + item.prix * item.quantite, 0)
  );

  addToCart(item: CartItem): void {
    this.items.update(current => {
      const existing = current.find(p => p.id === item.id);

      if (existing) {
        // Si le produit existe déjà, on incrémente
        return current.map(p =>
          p.id === item.id
            ? { ...p, quantite: p.quantite + item.quantite }
            : p
        );
      }

      // Sinon, on l’ajoute
      return [...current, item];
    });
  }

  removeFromCart(id: string): void {
    this.items.update(items => items.filter(item => item.id !== id));
  }

  clearCart(): void {
    this.items.set([]);
  }
}
