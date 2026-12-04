import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding, withRouterConfig } from '@angular/router';
import { provideEmailRegistration } from '@soundboard/players/data-access';
import { BrowserSpeechEngine, provideSpeech } from '@soundboard/speech/data-access';
import { provideSpotify } from '@soundboard/spotify/data-access';
import { provideSupabase } from '@soundboard/supabase/data-access';
import { environment } from '../environments/environment';
import { appRoutes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // 'computed' keeps the browser history intact when a guard cancels a back navigation.
    provideRouter(
      appRoutes,
      withComponentInputBinding(),
      withRouterConfig({ canceledNavigationResolution: 'computed' }),
    ),
    provideSupabase({ url: environment.supabaseUrl, anonKey: environment.supabaseAnonKey }),
    provideSpeech({ enabled: environment.features.nameSpeech, engine: BrowserSpeechEngine }),
    provideEmailRegistration(environment.features.emailRegistration),
    provideSpotify({ clientId: environment.spotifyClientId, redirectUri: environment.spotifyRedirectUri }),
  ],
};
