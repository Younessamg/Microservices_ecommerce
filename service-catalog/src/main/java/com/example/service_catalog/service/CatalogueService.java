package com.example.service_catalog.service;

import com.example.service_catalog.dto.CatalogueReponse;
import com.example.service_catalog.dto.CatalogueItemDto;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.service_catalog.repository.CatalogueRepository;

import java.util.List;

@RequiredArgsConstructor
@Service
public class CatalogueService {

    private final CatalogueRepository catalogueRepository;

    @Transactional(readOnly = true)
    public List<CatalogueReponse> estEnStocke(List<String> skuCodes) {
        return catalogueRepository.findBySkuCodeIn(skuCodes).stream()
                .map(catalogue -> CatalogueReponse.builder()
                        .skuCode(catalogue.getSkuCode())
                        .estEnStock(catalogue.getQuantite() > 0)
                        .build())
                .toList();
    }

    @Transactional(readOnly = true)
    public List<CatalogueItemDto> getAllCatalogueItems() {
        return catalogueRepository.findAll().stream()
                .map(catalogue -> CatalogueItemDto.builder()
                        .skuCode(catalogue.getSkuCode())
                        .quantite(catalogue.getQuantite())
                        .prix(catalogue.getPrix())
                        .build())
                .toList();
    }
}
