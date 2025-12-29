package com.example.service_catalog.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class CatalogueItemDto {
    private String skuCode;
    private Integer quantite;
    private Double prix;
}

