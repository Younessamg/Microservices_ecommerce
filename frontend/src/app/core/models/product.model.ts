/**
 * Modèles de données pour le domaine Produit
 * Mappés depuis les DTOs backend
 */

export interface Produit {
  id: string;
  libelle: string;
  description: string;
  prix: number;
}

export interface ProduitRequest {
  id?: string;
  libelle: string;
  description: string;
  prix: number;
}

export interface ProduitResponse {
  id: string;
  libelle: string;
  description: string;
  prix: number;
}

