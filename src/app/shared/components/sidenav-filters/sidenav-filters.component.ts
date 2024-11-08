import {Component, ViewChild, OnInit} from '@angular/core';
import {AvatarModule} from "primeng/avatar";
import {Button} from "primeng/button";
import {Ripple} from "primeng/ripple";
import {StyleClassModule} from "primeng/styleclass";
import {Sidebar, SidebarModule} from "primeng/sidebar";
import {GenreService} from "../../../core/services/genre.service";
import {NgForOf} from "@angular/common";
import {MovieService} from "../../../core/services/movie.service";
import {MessageService} from "primeng/api";
import {ToastModule} from "primeng/toast";

@Component({
  selector: 'app-sidenav-filters',
  standalone: true,
  imports: [AvatarModule, Button, Ripple, StyleClassModule, SidebarModule, NgForOf, ToastModule],
  providers: [MessageService],
  templateUrl: './sidenav-filters.component.html',
  styleUrl: './sidenav-filters.component.css',
})
export class SidenavFiltersComponent {
  genres: any[] = [];
  sidebarVisible: boolean = false;
  @ViewChild('sidebarRef') sidebarRef!: Sidebar;

  constructor(private genreService: GenreService, private movieService: MovieService, private messageService: MessageService) {}

  ngOnInit(): void {
    this.genreService.getGeneros().subscribe(
      (data) => {
        console.log("gola");
        if (data.isEmpty) {
          console.error('No se encontraron géneros');
        }
        this.genres = data;
      },
      (error) => {
        console.error('Error al obtener los géneros', error);
      }
    );
  }

  closeCallback(e: MouseEvent) {
    this.sidebarRef.close(e);
  }

  customFilter(name: string, $event: MouseEvent) {
    console.log('entro');
      this.movieService.findByGenre(name).subscribe(r=>{
        if(r.content.size == 0){
          this.messageService.add({severity:'error', summary: 'Error', detail: 'No se encontraron películas'});
        }
        this.closeCallback($event);

        console.log(r.content);
        this.movieService.movies = r.content;
      });
  }
}
