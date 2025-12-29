/**
 * Utilitaire pour gérer les états de chargement
 * Pattern réutilisable pour les composants
 */

export type LoadingState<T> = {
  data: T | null;
  loading: boolean;
  error: string | null;
};

export function createLoadingState<T>(): LoadingState<T> {
  return {
    data: null,
    loading: false,
    error: null
  };
}

export function setLoading<T>(state: LoadingState<T>): LoadingState<T> {
  return {
    ...state,
    loading: true,
    error: null
  };
}

export function setSuccess<T>(state: LoadingState<T>, data: T): LoadingState<T> {
  return {
    data,
    loading: false,
    error: null
  };
}

export function setError<T>(state: LoadingState<T>, error: string): LoadingState<T> {
  return {
    ...state,
    loading: false,
    error
  };
}

