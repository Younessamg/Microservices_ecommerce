// package com.example.gateway_service;

// import org.springframework.cloud.gateway.route.RouteLocator;
// import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;
// import org.springframework.context.annotation.Bean;
// import org.springframework.context.annotation.Configuration;

// @Configuration
// public class RoutesConfig {

//     // @Bean
//     public RouteLocator gatewayRoutes(RouteLocatorBuilder builder) {
//         return builder.routes()
//                 .route("r1", r -> r.path("/api/produits/**")
//                         .uri("lb://SERVICE-PRODUIT"))
//                 .route("r2", r -> r.path("/api/commande/**")
//                         .uri("lb://SERVICE-COMMANDE"))
//                 .route("r3", r -> r.path("/api/catalogue/**")
//                         .uri("lb://SERVICE-CATALOG"))
//                 .build();
//     }
// }
