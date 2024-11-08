import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MovieService } from '../../../core/services/movie.service';
import { ButtonModule } from 'primeng/button';
import { MovieCondition } from '../../../core/models/movie-condition';
import { Genre } from '../../../core/models/genre';
import { Director } from '../../../core/models/director';
import { Actor } from '../../../core/models/actor';
import { MovieFormat } from '../../../core/models/movie-format';
import {Movie} from "../../../core/models/movie";
import {AuthService} from "../../../core/services/auth.service";
import {DatePipe, DecimalPipe, NgFor} from "@angular/common";
import { ShoppingCartService } from '../../../core/services/shopping-cart.service';
import { MessageService } from 'primeng/api';
import { MovieItem } from '../../../core/models/movie-item';

@Component({
  selector: 'app-movie-detail',
  standalone: true,
  providers: [MessageService],
  imports: [ButtonModule, DatePipe, NgFor, DecimalPipe],
  templateUrl: './movie-detail.component.html',
  styleUrl: './movie-detail.component.css',
})
export class MovieDetailComponent implements OnInit {
  movie!: Movie;
  comment: string = '';
  rating: number = 0;
  constructor(
    private route: ActivatedRoute,
    private authService: AuthService,
    private messageService: MessageService,
    private shoppingCartService: ShoppingCartService,
    private movieService: MovieService
  ) {}

  ngOnInit(): void {
    // Obtener el ID de los parámetros de la ruta
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      // Usar el ID en la llamada al servicio
      this.movieService.get(id).subscribe((movie) => {
        console.log(movie);
        this.movie = movie;
        this.authService.sidenavFiltersVisible = false;
      });
    }
  }
  buyMovie() {
    console.log('Comprar película');
  }

  submitComment() {
    console.log('Comentario:');
    console.log('Rating:');

  }

  addToCart($event: MouseEvent, movie: Movie) {
    const movieItem = this.createMovieItem(movie);
    $event.stopPropagation();
    if (this.authService.isLogged()) {
      this.shoppingCartService
        .addProductToCart(<string>this.authService.getUserId(), movieItem)
        .subscribe((r) => {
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

  getQualification(qualification: string): string {
     switch (qualification) {
       case 'ONE':
         return '1';
       case 'TWO':
         return '2';
       case 'THREE':
         return '3';
       case 'FOUR':
         return '4';
       case 'FIVE':
         return '5';
       default:
         return '';
     }
  }

  getDirectors(directors: Director[]) {
    return directors.map((director) => director.name).join(', ');
  }

  getActors(actors: Actor[]) {
    return actors.map((actor) => actor.name).join(', ');
  }
}
