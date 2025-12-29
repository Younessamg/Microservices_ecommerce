import { Injectable, inject } from '@angular/core';
import { OAuthService } from 'angular-oauth2-oidc';
import { authConfig } from './auth.config';
import { Router } from '@angular/router';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private oauthService = inject(OAuthService);
    private router = inject(Router);
    private initialized = false;

    /**
     * Initialize OAuth - called by APP_INITIALIZER
     * Returns a Promise that resolves when OAuth is ready
     */
    async initializeOAuth(): Promise<void> {
        if (this.initialized) {
            return;
        }

        this.oauthService.configure(authConfig);
        this.oauthService.setStorage(sessionStorage);

        try {
            // Load discovery document
            await this.oauthService.loadDiscoveryDocument();
            console.log('Discovery document loaded');

            // Try to login (process callback if returning from Keycloak)
            const loginResult = await this.oauthService.tryLoginCodeFlow();
            console.log('Login result:', loginResult);
            console.log('Has valid token:', this.oauthService.hasValidAccessToken());

            if (this.oauthService.hasValidAccessToken()) {
                const token = this.oauthService.getAccessToken();
                console.log('Access token (first 50):', token?.substring(0, 50));
            }

            this.initialized = true;
        } catch (error) {
            console.error('OAuth initialization error:', error);
            this.initialized = true; // Mark as initialized even on error
        }
    }

    login(): void {
        this.oauthService.initCodeFlow();
    }

    logout(): void {
        this.oauthService.logOut();
    }

    get isLoggedIn(): boolean {
        return this.oauthService.hasValidAccessToken();
    }

    get accessToken(): string {
        return this.oauthService.getAccessToken();
    }

    get userName(): string {
        const claims = this.oauthService.getIdentityClaims() as any;
        return claims?.preferred_username || claims?.name || 'User';
    }

    get userEmail(): string {
        const claims = this.oauthService.getIdentityClaims() as any;
        return claims?.email || '';
    }
}
