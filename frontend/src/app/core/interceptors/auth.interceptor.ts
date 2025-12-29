/**
 * Interceptor pour ajouter automatiquement le token JWT
 * à toutes les requêtes HTTP
 */

import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../../auth/auth.service';
import { Router } from '@angular/router';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Récupère le token
  const token = authService.accessToken;

  // Clone la requête et ajoute le header Authorization si token disponible
  if (token) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  // Passe la requête au prochain handler
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      // Gestion des erreurs 401 (non autorisé)
      if (error.status === 401) {
        console.warn('Token invalide ou expiré, redirection vers login');
        authService.logout();
        router.navigate(['/login']);
      }

      // Gestion des erreurs 503 (service indisponible - Circuit Breaker)
      if (error.status === 503) {
        console.error('Service temporairement indisponible (Circuit Breaker)');
      }

      return throwError(() => error);
    })
  );
};

