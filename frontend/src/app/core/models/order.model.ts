/**
 * Modèles de données pour le domaine Commande
 * Mappés depuis les DTOs backend
 */

export interface ArticleLigneCommande {
  id?: number;
  skucode: string;
  prix: number;
  quantite: number;
}

export interface CommandeRequest {
  articleLigneCommandeDtoList: ArticleLigneCommande[];
  nom: string;
  prenom: string;
  email: string;
}

export interface CommandeResponse {
  message: string;
}

