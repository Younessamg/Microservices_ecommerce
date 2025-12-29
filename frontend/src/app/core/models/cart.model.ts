/**
 * Modèles pour la gestion du panier (frontend uniquement)
 */

import { Produit } from './product.model';

export interface CartItem {
  product: Produit;
  quantity: number;
  skuCode: string;
  stockInfo?: {
    available: boolean;
    stockQuantity: number;
  };
}

export interface CartSummary {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
}

