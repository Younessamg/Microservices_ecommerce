/**
 * Service de gestion du panier (état frontend)
 * Utilise Signals pour la réactivité
 */

import { Injectable, signal, computed } from '@angular/core';
import { CartItem, CartSummary } from '../models/cart.model';
import { Produit } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  // État du panier avec Signals
  private readonly items = signal<CartItem[]>([]);

  // Computed signals pour les valeurs dérivées
  readonly cartItems = this.items.asReadonly();
  readonly totalItems = computed(() => 
    this.items().reduce((sum, item) => sum + item.quantity, 0)
  );
  readonly totalPrice = computed(() =>
    this.items().reduce((sum, item) => sum + (item.product.prix * item.quantity), 0)
  );
  readonly isEmpty = computed(() => this.items().length === 0);
  readonly summary = computed<CartSummary>(() => ({
    items: this.items(),
    totalItems: this.totalItems(),
    totalPrice: this.totalPrice()
  }));

  /**
   * Ajoute un produit au panier ou incrémente la quantité
   */
  addItem(product: Produit, skuCode: string, quantity: number = 1): void {
    const currentItems = this.items();
    const existingIndex = currentItems.findIndex(
      item => item.product.id === product.id
    );

    if (existingIndex >= 0) {
      // Produit déjà dans le panier, incrémenter la quantité
      const updatedItems = [...currentItems];
      updatedItems[existingIndex] = {
        ...updatedItems[existingIndex],
        quantity: updatedItems[existingIndex].quantity + quantity
      };
      this.items.set(updatedItems);
    } else {
      // Nouveau produit
      const newItem: CartItem = {
        product,
        quantity,
        skuCode
      };
      this.items.set([...currentItems, newItem]);
    }
  }

  /**
   * Met à jour la quantité d'un item
   */
  updateQuantity(productId: string, quantity: number): void {
    if (quantity <= 0) {
      this.removeItem(productId);
      return;
    }

    const currentItems = this.items();
    const updatedItems = currentItems.map(item =>
      item.product.id === productId
        ? { ...item, quantity }
        : item
    );
    this.items.set(updatedItems);
  }

  /**
   * Supprime un item du panier
   */
  removeItem(productId: string): void {
    const currentItems = this.items();
    const filteredItems = currentItems.filter(
      item => item.product.id !== productId
    );
    this.items.set(filteredItems);
  }

  /**
   * Vide complètement le panier
   */
  clearCart(): void {
    this.items.set([]);
  }

  /**
   * Met à jour les informations de stock pour un item
   */
  updateStockInfo(productId: string, stockInfo: CartItem['stockInfo']): void {
    const currentItems = this.items();
    const updatedItems = currentItems.map(item =>
      item.product.id === productId
        ? { ...item, stockInfo }
        : item
    );
    this.items.set(updatedItems);
  }

  /**
   * Vérifie si un produit est dans le panier
   */
  hasProduct(productId: string): boolean {
    return this.items().some(item => item.product.id === productId);
  }

  /**
   * Récupère la quantité d'un produit dans le panier
   */
  getQuantity(productId: string): number {
    const item = this.items().find(item => item.product.id === productId);
    return item?.quantity ?? 0;
  }
}

