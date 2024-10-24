import {Component, OnInit} from '@angular/core';
import {Button} from "primeng/button";
import {TagModule} from "primeng/tag";
import {NgClass, NgForOf} from "@angular/common";
import {DataViewModule} from 'primeng/dataview';
import {MovieService} from "../../../core/services/movie.service";
import {OrderListModule} from "primeng/orderlist";
import {PaginatorModule, PaginatorState} from "primeng/paginator";
import {MatTooltip} from "@angular/material/tooltip";
import {PageRequest} from "../../../shared/utils/PageRequest";
import {AuthService} from "../../../core/services/auth.service";
import {ToastModule} from "primeng/toast";
import {MessageService} from "primeng/api";
import {Router} from '@angular/router';
import {ShoppingCartService} from "../../../core/services/shopping-cart.service";
import {Movie} from "../../../core/models/movie";
import {MovieItem} from "../../../core/models/movie-item";

@Component({
  selector: 'app-list-movies',
  standalone: true,
  providers: [MessageService],
  imports: [
    TagModule,
    NgClass,
    DataViewModule,
    Button,
    NgForOf,
    OrderListModule,
    PaginatorModule,
    MatTooltip,
    ToastModule,
  ],
  templateUrl: './list-movies.component.html',
  styleUrl: './list-movies.component.css',
})
export class ListMoviesComponent implements OnInit {
  layout: 'list' | 'grid' = 'list';
  first: number = 1;
  rows: any = 20;
  totalRecords: number = 120;
  page = 0;

  constructor(
    protected movieService: MovieService,
    private messageService: MessageService,
    private authService: AuthService,
    private shoppingCartService: ShoppingCartService,
    private router: Router
  ) {
  }

  ngOnInit(): void {
    this.movieService
      .page(this.page, this.rows)
      .subscribe((response: PageRequest) => {
        console.log(response.content);
        this.movieService.movies = response.content;
        this.authService.sidenavFiltersVisible = true;
        this.movieService.movies.forEach((r) => {
          //calculate a vote avg
          r.voteAvg = 5;
        });
        this.totalRecords = response.page.totalElements;
      });
  }

  onMovieDetailClick(movieId: string): void {
    console.log('movieId', movieId);
    this.router.navigate(['/pages/movie-detail', movieId]).then();
  }

  onPageChange(event: PaginatorState) {
    this.page = <number>event.page;
    this.rows = event.rows;
    this.ngOnInit();
  }

  addToCart($event: MouseEvent, movie: Movie) {
    const movieItem = this.createMovieItem(movie);
    $event.stopPropagation();
    if (this.authService.isLogged()) {
      this.shoppingCartService.addProductToCart(<string> this.authService.getUserId(), movieItem).subscribe(r => {
        this.shoppingCartService.amountOfProductsInCart += 1;
        this.messageService.add({
          severity: 'success',
          summary: 'Mensaje informativo',
          detail: 'Película agregada al carrito',
        });
      });

    } else {
      this.authService.login();
    }
  }

  addToFavorites($event: MouseEvent) {
    $event.stopPropagation();
    if (this.authService.isLogged()) {
      this.messageService.add({
        severity: 'success',
        summary: 'Mensaje informativo',
        detail: 'Película agregada a favoritos'
      });
    } else {
      this.authService.login();
    }
  }

  private createMovieItem(movie: Movie) {
    console.log(movie);
    const movieItem = new MovieItem();
    movieItem.title = movie.title;
    movieItem.price = movie.price;
    movieItem.quantity = 1;
    movieItem.movieId = movie.id;
    movieItem.imageUrl = movie.imageUrl;
    return movieItem;
  }
}
