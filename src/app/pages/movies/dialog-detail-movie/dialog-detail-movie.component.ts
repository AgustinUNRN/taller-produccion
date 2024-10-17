import {AfterViewInit, Component, inject, model, OnInit} from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogActions, MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from "@angular/material/dialog";
import {MatFormField, MatLabel} from "@angular/material/form-field";
import {MatButton} from "@angular/material/button";
import {MovieService} from "../../../core/services/movie.service";
import {Movie} from "../../../core/models/movie";

@Component({
  selector: 'app-dialog-detail-movie',
  standalone: true,
  imports: [
    MatDialogTitle,
    MatDialogContent,
    MatLabel,
    MatDialogActions,
    MatButton,
    MatDialogClose,
    MatFormField
  ],
  templateUrl: './dialog-detail-movie.component.html',
  styleUrl: './dialog-detail-movie.component.css'
})
export class DialogDetailMovieComponent implements AfterViewInit {
  constructor(private movieService: MovieService) {
  }

  readonly dialogRef = inject(MatDialogRef<DialogDetailMovieComponent>);
  readonly data = inject<any>(MAT_DIALOG_DATA);
  protected movie: Movie = new Movie();

  ngAfterViewInit(): void {
    this.movieService.get(this.data.id).subscribe(movie => {
      this.movie = movie;
    });
  }

  onNoClick(): void {
    this.dialogRef.close();
  }
}
