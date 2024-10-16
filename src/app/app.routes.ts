import {Routes} from '@angular/router';
import {RootingBrowserNavComponent} from "./shared/components/rooting-browser-nav/rooting-browser-nav.component";
import {navigation} from "./shared/utils/navigate-util";
import {ListMoviesComponent} from "./pages/movies/list-movies/list-movies.component";
import {AuthKeycloakGuard} from "./core/init/auth-keycloak.guard";
import {CreateMovieComponent} from "./pages/movies/create-movie/create-movie.component";
import {ListMoviesAdminComponent} from "./pages/movies/list-movies-admin/list-movies-admin.component";
import { MovieDetailComponent } from './shared/components/movie-detail/movie-detail.component';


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
          {path: navigation.register, component: CreateMovieComponent, loadChildren: () => import('./pages/movies/create-movie/create-movie-routing.module').then(r => r.CreateMovieRoutingModule)},
          {path: navigation.update + navigation.id, component: CreateMovieComponent},
          {path: navigation.list, component: ListMoviesAdminComponent},
        ]
      },
      {path: 'home', component: ListMoviesComponent},
      {path: 'movie-detail/:id', component: MovieDetailComponent } // Ruta para el detalle de la película
    ]
  },
  {path: '', redirectTo: navigation.pages + "/" + navigation.home, pathMatch: 'full'},
  {path: '**', redirectTo: navigation.home, pathMatch: 'full'},


];
