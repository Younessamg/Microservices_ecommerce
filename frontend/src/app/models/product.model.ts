export interface Product {
    id: string;
    libelle: string;
    description: string;
    prix: number;
}

export interface ArticleLigneCommandeDto {
    id?: number;
    skucode: string;
    prix: number;
    quantite: number;
}

export interface CommandeRequest {
    articleLigneCommandeDtoList: ArticleLigneCommandeDto[];
    nom: string;
    prenom: string;
    email: string;
}

export interface CartItem {
    product: Product;
    quantity: number;
}

export interface CatalogueProduct {
  skuCode: string;
  libelle: string;
  description: string;
  prix: number;
  quantite: number;
}

export interface CommandeItemRequest {
  skuCode: string;
  quantite: number;
}

export interface CommandeRequest {
  items: CommandeItemRequest[];
}

