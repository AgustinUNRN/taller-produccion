import { Routes } from '@angular/router';
import {RootingBrowserNavComponent} from "./shared/components/rooting-browser-nav/rooting-browser-nav.component";
import {navigation} from "./shared/utils/navigate-util";
import {ListMoviesComponent} from "./pages/movies/list-movies/list-movies.component";
import {AuthKeycloakGuard} from "./core/init/auth-keycloak.guard";

export const routes: Routes = [
  {path: navigation.pages, /*canActivate: [AuthKeycloakGuard]*/
    component: RootingBrowserNavComponent, children: [
      {path: navigation.home,  loadChildren: () => import('./pages/movies/list-movies/list-of-movies-routing.module').
        then(r => r.ProductListRoutingModule)},

/*      {path: navigation.notes,
        loadChildren: () => import('./pages/notes/notes.routes').then(r => r.NotesRoutes)},

      {path: navigation.purchases,
        loadChildren: () => import('./pages/purchases/purchases.routes').then(r => r.PurchasesRoutes)},

      {path: navigation.providers,
        loadChildren: () => import('./pages/providers/providers.routes').then(r => r.ProvidersRoutes)},

      {path: navigation.brands,
        loadChildren: () => import('./pages/brands/brands.routes').then(r => r.BrandsRoutes)},
      {path: navigation.pays,
        loadChildren: () => import('./pages/pays/pays.routes').then(r => r.PaysRoutes)
      },

      {path: navigation.endorsements,
        loadChildren: () => import('./pages/endorsements/endorsements.routes').then(r => r.EndorsementsRoutes)},*/

    {path: 'home', component: ListMoviesComponent}

    ]},
  {path: '', redirectTo: navigation.pages + "/" + navigation.home, pathMatch: 'full'},
  {path: '**', redirectTo: navigation.home, pathMatch: 'full'},



];
