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
import {DatePipe} from "@angular/common";

@Component({
  selector: 'app-movie-detail',
  standalone: true,
  imports: [ButtonModule, DatePipe],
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

  addToCart() {
    console.log('Agregar al carrito');
  }

  submitComment() {
    console.log('Comentario:');
    console.log('Rating:');
    // Aquí puedes agregar la lógica para enviar el comentario y la calificación al servidor
  }
}
