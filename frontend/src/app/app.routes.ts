import { Routes } from '@angular/router';
import { authGuard } from './auth/auth.guard';
import { LoginPageComponent } from './features/auth/pages/login-page/login-page.component';
import { HomePageComponent } from './features/home/pages/home-page/home-page.component';
import { ProductsListComponent } from './features/products/pages/products-list/products-list.component';
import { CartPageComponent } from './features/cart/pages/cart-page/cart-page.component';
import { OrderSuccessComponent } from './features/order/pages/order-success/order-success.component';

/**
 * Routes de l'application
 * Architecture modulaire avec lazy loading par domaine métier
 */
export const routes: Routes = [
    // Page d'accueil
    { 
        path: '', 
        component: HomePageComponent, 
        canActivate: [authGuard] 
    },
    { 
        path: 'home', 
        component: HomePageComponent, 
        canActivate: [authGuard] 
    },
    
    // Authentification
    { 
        path: 'login', 
        component: LoginPageComponent 
    },
    
    // Produits
    { 
        path: 'products', 
        component: ProductsListComponent, 
        canActivate: [authGuard] 
    },
    
    // Panier
    { 
        path: 'cart', 
        component: CartPageComponent, 
        canActivate: [authGuard] 
    },
    
    // Commande
    { 
        path: 'order-success', 
        component: OrderSuccessComponent, 
        canActivate: [authGuard] 
    },
    
    // Redirection par défaut
    { 
        path: '**', 
        redirectTo: '' 
    }
];
