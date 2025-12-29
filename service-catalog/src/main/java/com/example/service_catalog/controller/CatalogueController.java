package com.example.service_catalog.controller;

import com.example.service_catalog.dto.CatalogueReponse;
import com.example.service_catalog.dto.CatalogueItemDto;
import com.example.service_catalog.service.CatalogueService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RequiredArgsConstructor
@RestController
@RequestMapping("/api/catalogue")
public class CatalogueController {

    private final CatalogueService catalogueService;

    @GetMapping
    @ResponseStatus(HttpStatus.OK)
    public List<CatalogueReponse> estEnStocke(@RequestParam List<String> skuCode) {
        return catalogueService.estEnStocke(skuCode);
    }

    @GetMapping("/all")
    @ResponseStatus(HttpStatus.OK)
    public List<CatalogueItemDto> getAllCatalogueItems() {
        return catalogueService.getAllCatalogueItems();
    }
}
