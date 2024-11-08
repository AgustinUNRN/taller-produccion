import {ApplicationConfig, importProvidersFrom, provideZoneChangeDetection} from '@angular/core';
import {PreloadAllModules, provideRouter, withHashLocation, withPreloading} from '@angular/router';

import { routes } from './app.routes';
import {HttpClient, HttpClientModule, provideHttpClient, withInterceptorsFromDi} from "@angular/common/http";
import {BrowserAnimationsModule, provideAnimations} from "@angular/platform-browser/animations";
import {PrimeNGConfig} from "primeng/api";
import {DatePipe, DOCUMENT, registerLocaleData} from "@angular/common";
import {provideAnimationsAsync} from "@angular/platform-browser/animations/async";
import {MAT_DATE_LOCALE} from "@angular/material/core";
import {primeNgTraslation} from "./shared/utils/prime-ng-traslation";
import {BrowserModule} from "@angular/platform-browser";
import {KeycloakBearerInterceptorProvider, KeycloakInitializerProvider} from "./core/init/app-inits";
import {KeycloakService} from "keycloak-angular";
import localeEs from '@angular/common/locales/es-AR';
registerLocaleData(localeEs);
registerLocaleData(localeEs, 'AR');

export const appConfig: ApplicationConfig = {
  providers: [

    //provideEnvironmentNgxMask(),
    BrowserModule,
    BrowserAnimationsModule,
    importProvidersFrom(BrowserAnimationsModule),
    {provide: Window, useValue: window},
    {provide: PrimeNGConfig, useValue: primeNgTraslation()},
    {provide: MAT_DATE_LOCALE, useValue: 'AR'},
    KeycloakService,
    DatePipe,
    provideRouter(routes, withPreloading(PreloadAllModules),withHashLocation()),
    provideHttpClient(withInterceptorsFromDi()),
    provideAnimations(),
    KeycloakInitializerProvider,
    KeycloakBearerInterceptorProvider,
    { provide: Document, useExisting: DOCUMENT },
    /*TranslateModule.forRoot({
      defaultLanguage: 'ar',
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient]
      }
    }).providers!, provideAnimationsAsync(), provideAnimationsAsync(),
*/
  ]

};
