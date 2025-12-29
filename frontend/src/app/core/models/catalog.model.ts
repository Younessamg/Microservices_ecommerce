/**
 * Modèles de données pour le domaine Catalogue/Stock
 * Mappés depuis les DTOs backend
 */

export interface CatalogueItem {
  skuCode: string;
  quantite: number;
  prix: number;
}

export interface CatalogueStockResponse {
  skuCode: string;
  estEnStock: boolean;
}

