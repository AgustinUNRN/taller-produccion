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
@Component({
  selector: 'app-list-movies',
  standalone: true,
  imports: [
    TagModule,
    NgClass,
    DataViewModule,
    Button,
    NgForOf,
    OrderListModule,
    PaginatorModule,
    MatTooltip,

  ],
  templateUrl: './list-movies.component.html',
  styleUrl: './list-movies.component.css'
})
export class ListMoviesComponent implements OnInit {
  layout: "list" | "grid" = "list";
  first: number = 1;
  rows: any = 20;
  totalRecords: number = 120;
  page = 0;

  constructor(protected movieService: MovieService) {

  }

  ngOnInit(): void {
    this.movieService.page(this.page, this.rows).subscribe((response: PageRequest) => {
      console.log(response.page);
      this.movieService.movies = response.content;
        this.movieService.movies.forEach(r=>{
        //calculate a vote avg
        r.votesAvg  = 5
        });
      this.totalRecords = response.page.totalElements;
    });
  }


  onPageChange(event: PaginatorState) {
    this.page = <number>event.page;
    this.rows = event.rows;
    this.ngOnInit();
  }
}
