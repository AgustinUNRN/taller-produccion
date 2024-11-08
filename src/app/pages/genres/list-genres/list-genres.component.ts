import {Component, OnInit} from '@angular/core';
import {Button} from "primeng/button";
import {DatePipe} from "@angular/common";
import {MatTooltip} from "@angular/material/tooltip";
import {PaginatorModule, PaginatorState} from "primeng/paginator";
import {PrimeTemplate} from "primeng/api";
import {TableModule} from "primeng/table";
import {GenreService} from "../../../core/services/genre.service";
import {Genre} from "../../../core/models/genre";
import {Router} from "@angular/router";

@Component({
  selector: 'app-list-genres',
  standalone: true,
  imports: [
    Button,
    DatePipe,
    MatTooltip,
    PaginatorModule,
    PrimeTemplate,
    TableModule
  ],
  templateUrl: './list-genres.component.html',
  styleUrl: './list-genres.component.css'
})
export class ListGenresComponent implements OnInit {
  genres: Genre[] = [];
  loading: boolean = true;

  constructor(
    private genreService: GenreService,
    private router: Router
  ) {
  }

  ngOnInit(): void {
    this.genreService.getGeneros().subscribe((genres: Genre[]) => {
      console.log(genres);
      this.genres = genres;
      this.loading = false;
    });
  }

  goToRegister() {
    this.router.navigate(['pages/genres-admin/register']).then();

  }


  gotToUpdate(id: string) {
    this.router.navigate(['pages/genres-admin/update', id]).then();
  }

  delete(id: string) {
    this.genreService.delete(id).subscribe(() => {
      this.genres = this.genres.filter(genre => genre.id !== id);
    });
  }
}
