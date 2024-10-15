import {Component, OnInit} from '@angular/core';
import {TableModule} from "primeng/table";
import {MovieService} from "../../../core/services/movie.service";
import {DatePipe, PercentPipe} from "@angular/common";
import {MatTooltip} from "@angular/material/tooltip";
import {PaginatorModule, PaginatorState} from "primeng/paginator";
import {Button} from "primeng/button";
import {Router} from "@angular/router";

@Component({
  selector: 'app-list-movies-admin',
  standalone: true,
  imports: [
    TableModule,
    DatePipe,
    PercentPipe,
    MatTooltip,
    PaginatorModule,
    Button
  ],
  templateUrl: './list-movies-admin.component.html',
  styleUrl: './list-movies-admin.component.css'
})
export class ListMoviesAdminComponent implements OnInit {
  page: number = 0;
  size: number = 10;
  loading: boolean = true;
  totalRecords: number = 10;
  constructor(protected movieService: MovieService,
              private router: Router) {

  }

  ngOnInit(): void {
    this.movieService.page(this.page, this.size).subscribe(page => {
      console.log(page);

      this.loading = false;
      this.movieService.movies = page.content;
      this.totalRecords = page.page.totalElements;
      this.size = page.page.size;
      this.page = page.page.number;
    });
  }

  onPageChange($event: PaginatorState) {
    this.page =<number> $event.page;
    this.size =<number> $event.rows;
    this.ngOnInit();
  }

  goToRegister() {
    this.router.navigate(['pages/movies-admin/register']).then( );
  }
}
