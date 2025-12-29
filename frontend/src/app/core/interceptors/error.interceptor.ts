/**
 * Interceptor pour la gestion globale des erreurs
 * Logging et notifications utilisateur
 */

import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      // Log de l'erreur pour le debugging
      console.error('HTTP Error:', {
        url: req.url,
        status: error.status,
        statusText: error.statusText,
        message: error.message
      });

      // Gestion spécifique selon le type d'erreur
      let errorMessage = 'Une erreur est survenue';

      if (error.status === 0) {
        errorMessage = 'Impossible de contacter le serveur. Vérifiez votre connexion.';
      } else if (error.status >= 500) {
        errorMessage = 'Erreur serveur. Veuillez réessayer plus tard.';
      } else if (error.status === 404) {
        errorMessage = 'Ressource non trouvée.';
      } else if (error.status === 400) {
        errorMessage = error.error?.message || 'Requête invalide.';
      }

      // Ici on pourrait émettre un signal ou utiliser un service de notification
      // Pour l'instant, on log simplement

      return throwError(() => ({
        ...error,
        userMessage: errorMessage
      }));
    })
  );
};

