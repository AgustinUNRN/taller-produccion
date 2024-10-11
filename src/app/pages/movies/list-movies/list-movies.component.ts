import {Component, OnInit} from '@angular/core';
import {Button} from "primeng/button";
import {TagModule} from "primeng/tag";
import {NgClass, NgForOf} from "@angular/common";
import { DataViewModule } from 'primeng/dataview';
import {MovieService} from "../../../core/services/movie.service";

@Component({
  selector: 'app-list-movies',
  standalone: true,
  imports: [
    TagModule,
    NgClass,
    DataViewModule,
    Button,
    NgForOf,

  ],
  templateUrl: './list-movies.component.html',
  styleUrl: './list-movies.component.css'
})
export class ListMoviesComponent implements OnInit {
  products: any;
  layout: "list" | "grid" = "list";

  constructor(private movieService: MovieService) {

  }

  ngOnInit(): void {
      this.movieService.allByCommerce().subscribe((data: any) => {
        console.log(data);
      });

  }

  getSeverity(product: any):any {
    switch (product.inventoryStatus) {
      case 'INSTOCK':
        return 'success';

      case 'LOWSTOCK':
        return 'warning';

      case 'OUTOFSTOCK':
        return 'danger';

      default:
        return null;
    }
  };
}
