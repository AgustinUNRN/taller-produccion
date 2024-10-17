import {Component, inject, OnInit} from '@angular/core';
import {TableModule} from "primeng/table";
import {MovieService} from "../../../core/services/movie.service";
import {DatePipe, PercentPipe} from "@angular/common";
import {MatTooltip} from "@angular/material/tooltip";
import {PaginatorModule, PaginatorState} from "primeng/paginator";
import {Button} from "primeng/button";
import {Router} from "@angular/router";
import {MatDialog} from "@angular/material/dialog";
import {DialogDetailMovieComponent} from "../dialog-detail-movie/dialog-detail-movie.component";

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
  readonly dialog = inject(MatDialog);

  constructor(protected movieService: MovieService,
              private router: Router) {

  }

  ngOnInit(): void {
    this.movieService.page(this.page, this.size).subscribe(page => {

      this.loading = false;
      this.movieService.movies = page.content;
      this.totalRecords = page.page.totalElements;
      this.size = page.page.size;
      this.page = page.page.number;
    });
  }

  onPageChange($event: PaginatorState) {
    this.page = <number>$event.page;
    this.size = <number>$event.rows;
    this.ngOnInit();
  }

  goToRegister() {
    this.router.navigate(['pages/movies-admin/register']).then();
  }

  goToDetail(id: string) {
    const dialogRef = this.dialog.open(DialogDetailMovieComponent, {
      data: {id: id},
    });
    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
      if (result !== undefined) {
      }
    });
  }

  gotToUpdate(id: string) {
    this.router.navigate(['pages/movies-admin/update', id]).then();
  }
}
