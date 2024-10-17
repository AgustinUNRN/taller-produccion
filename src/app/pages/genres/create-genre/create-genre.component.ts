import {Component, OnInit} from '@angular/core';
import {MatFormField, MatLabel} from "@angular/material/form-field";
import {MatInput} from "@angular/material/input";
import {PaginatorModule} from "primeng/paginator";
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {ToastModule} from "primeng/toast";
import {ActivatedRoute, Router} from "@angular/router";
import {AuthService} from "../../../core/services/auth.service";
import {MovieService} from "../../../core/services/movie.service";
import {GenreService} from "../../../core/services/genre.service";
import {MessageService} from "primeng/api";
import {Genre} from "../../../core/models/genre";
import {MatButton} from "@angular/material/button";

@Component({
  selector: 'app-create-genre',
  standalone: true,
  imports: [
    MatFormField,
    MatInput,
    MatLabel,
    PaginatorModule,
    ReactiveFormsModule,
    ToastModule,
    MatButton
  ],
  templateUrl: './create-genre.component.html',
  styleUrl: './create-genre.component.css'
})
export class CreateGenreComponent implements OnInit {
  blockedUI = false;
  isUpdate = false;
  genreForm: FormGroup = new FormGroup<any>({});

  constructor(
    private route: ActivatedRoute,
    private authService: AuthService,
    private router: Router,
    private fb: FormBuilder,
    private genreService: GenreService,
    private messageService: MessageService,
  ) {
    this.genreForm = this.fb.group({
      id: [null],
      description: [null],
      name: [null, [Validators.required]],
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isUpdate = true;
      this.genreService.get(id).subscribe((movie) => {
        console.log(movie);
        this.addValuesToForm(movie);
        this.authService.sidenavFiltersVisible = false;
      });
    }
  }

  private addValuesToForm(genre: Genre) {
    this.genreForm.patchValue({
      id: genre.id,
      name: genre.name,
      description: genre.description,
    });
  }
  private update() {
    this.blockUI();
    this.genreService.update(this.createGenre()).subscribe(() => {
        this.unblockUI();
        this.navigateToList();
      },
      error => {
        this.messageService.add({severity:'error', summary:error.error.title, detail:error.error.detail});

      });
  }
  save() {
    if (this.isUpdate) {
      this.update();
      return;
    }
    this.blockUI();
    this.genreService.create(this.createGenre()).subscribe(() => {
      this.unblockUI();
      this.navigateToList();
    },error => {
      this.messageService.add({severity:'error', summary:error.error.title, detail:error.error.detail});
    });
  }

  private createGenre() {
      let genre = new Genre();
      genre.id = this.genreForm.get('id')?.value;
      genre.name = this.genreForm.get('name')?.value;
      genre.description = this.genreForm.get('description')?.value;
      return genre;
  }

  private blockUI() {
    this.blockedUI = true;
  }

  private unblockUI() {
    this.blockedUI = false;
  }

   navigateToList() {
    this.router.navigate(['pages/genres-admin/list']).then();
  }
}
