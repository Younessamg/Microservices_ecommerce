package com.example.service_commande.event;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CommandeEtablieEvent {
    private String numCommande;
    private String nom;
    private String prenom;
    private String email;
    private List<ProductDetail> produits;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ProductDetail {
        private String skuCode;
        private Integer quantite;
        private BigDecimal prix;
    }
}
