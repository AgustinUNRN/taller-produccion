import {Routes} from '@angular/router';
import {RootingBrowserNavComponent} from "./shared/components/rooting-browser-nav/rooting-browser-nav.component";
import {navigation} from "./shared/utils/navigate-util";
import {ListMoviesComponent} from "./pages/movies/list-movies/list-movies.component";
import {AuthKeycloakGuard} from "./core/init/auth-keycloak.guard";
import {CreateMovieComponent} from "./pages/movies/create-movie/create-movie.component";
import {ListMoviesAdminComponent} from "./pages/movies/list-movies-admin/list-movies-admin.component";
import { MovieDetailComponent } from './shared/components/movie-detail/movie-detail.component';
import {ListGenresComponent} from "./pages/genres/list-genres/list-genres.component";
import {CreateGenreComponent} from "./pages/genres/create-genre/create-genre.component";
import {DetailShoppingCartComponent} from "./pages/detail-shopping-cart/detail-shopping-cart.component";
import {SalesDetailHistoryComponent} from "./pages/sales-detail-history/sales-detail-history.component";


export const routes: Routes = [
  {
    path: navigation.pages,
    component: RootingBrowserNavComponent, children: [
      {
        path: navigation.home,
        loadChildren: () => import('./pages/movies/list-movies/list-of-movies-routing.module').then(r => r.ProductListRoutingModule)
      },
      {
        path: navigation.moviesAdmin, canActivate: [AuthKeycloakGuard], children: [
          {path: navigation.list, component: ListMoviesAdminComponent},
          {path: navigation.register, component: CreateMovieComponent},
          {path: navigation.update + navigation.id, component: CreateMovieComponent},
        ]
      },
      {
        path: navigation.genres, canActivate: [AuthKeycloakGuard], children: [
          {path: navigation.list, component: ListGenresComponent},
          {path: navigation.register, component: CreateGenreComponent},
          {path: navigation.update + navigation.id, component: CreateGenreComponent},
        ]
      },
      {
        path: navigation.shoppingCart, canActivate: [AuthKeycloakGuard], children: [
          {path: navigation.detail, component: DetailShoppingCartComponent},
        ]
      },
      {
        path: navigation.sales, canActivate: [AuthKeycloakGuard], children: [
          {path: 'history', component: SalesDetailHistoryComponent},
        ]
      },
      {path: 'home', component: ListMoviesComponent},
      {path: 'movie-detail/:id', component: MovieDetailComponent } // Ruta para el detalle de la película
    ]
  },
  {path: '', redirectTo: navigation.pages + "/" + navigation.home, pathMatch: 'full'},
  {path: '**', redirectTo: navigation.home, pathMatch: 'full'},


];
