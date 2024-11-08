import {ChangeDetectionStrategy, Component, inject, OnInit, signal} from '@angular/core';
import {ActivatedRoute, Router} from "@angular/router";
import {AuthService} from "../../../core/services/auth.service";
import {MovieService} from "../../../core/services/movie.service";
import {MatFormField, MatFormFieldModule, MatLabel} from "@angular/material/form-field";
import {MatInput} from "@angular/material/input";
import {MatOption, MatSelect} from "@angular/material/select";
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {ToastModule} from "primeng/toast";
import {Movie} from "../../../core/models/movie";
import {MatButton} from "@angular/material/button";
import {Genre} from "../../../core/models/genre";
import {GenreService} from "../../../core/services/genre.service";
import {MatChipGrid, MatChipInput, MatChipInputEvent, MatChipRow} from "@angular/material/chips";
import {Director} from "../../../core/models/director";
import {MatIcon} from "@angular/material/icon";
import {LiveAnnouncer} from "@angular/cdk/a11y";
import {COMMA, ENTER} from "@angular/cdk/keycodes";
import {Actor} from "../../../core/models/actor";
import {MAT_DATE_LOCALE, provideNativeDateAdapter} from "@angular/material/core";
import {MatDatepickerModule} from "@angular/material/datepicker";
import {MessageService} from "primeng/api";

@Component({
  selector: 'app-create-movie',
  standalone: true,
  providers: [provideNativeDateAdapter(), MessageService,
    {provide: MAT_DATE_LOCALE, useValue: 'es-ar'},
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    MatLabel,
    MatInput,
    MatDatepickerModule,
    MatFormFieldModule,
    MatFormField,
    MatSelect,
    MatOption,
    ReactiveFormsModule,
    ToastModule,
    MatButton,
    MatChipGrid,
    MatChipRow,
    MatIcon,
    MatChipInput
  ],
  templateUrl: './create-movie.component.html',
  styleUrl: './create-movie.component.css'
})
export class CreateMovieComponent implements OnInit {
  blockedUI = false;
  isUpdate = false;
  movieForm: FormGroup;
  genres: Genre[] = [];
  readonly addOnBlur = true;
  readonly separatorKeysCodes = [ENTER, COMMA] as const;
  readonly announcer = inject(LiveAnnouncer);

  readonly directors = signal<Director[]>([]);
  readonly actors = signal<Actor[]>([]);

  constructor(
    private route: ActivatedRoute,
    private authService: AuthService,
    private router: Router,
    private fb: FormBuilder,
    private movieService: MovieService,
    private genreService: GenreService,
    private messageService: MessageService,
  ) {
    this.movieForm = this.fb.group({
      id: [null],
      releaseDate: [null, Validators.required],
      director: [null],
      title: [null, [Validators.required, Validators.maxLength(255)]],
      price: [null, [Validators.required, Validators.maxLength(255)]],
      imageUrl: [null, [Validators.required, Validators.maxLength(255)]],
      description: [null],
      genre: [null, [Validators.required]],
      movieCondition: [null, [Validators.required, Validators.maxLength(255)]],
      format: [null, [Validators.required, Validators.maxLength(255)]],
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isUpdate = true;
      this.movieService.get(id).subscribe((movie) => {
        console.log(movie);
        this.addValuesToForm(movie);
        this.authService.sidenavFiltersVisible = false;
      });
    }
    this.genreService.getGeneros().subscribe(res => {
      this.genres = res;
    });

  }

  save() {
    if (this.isUpdate) {
      this.update();
      return;
    }
    this.blockUI();
    this.movieService.create(this.createMovie()).subscribe(() => {
      this.unblockUI();
      this.navigateToList();
    },error => {
      this.messageService.add({severity:'error', summary:error.error.title, detail:error.error.detail});
    });
  }

  navigateToList() {
    this.router.navigate(['pages/movies-admin/list']).then();
  }

  private addValuesToForm(movie: Movie) {
    this.movieForm.patchValue({
      id: movie.id,
      director: movie.director,
      title: movie.title,
      price: movie.price,
      imageUrl: movie.imageUrl,
      description: movie.description,
      movieCondition: movie.movieCondition,
      format: movie.format,
      genre: movie.genre.id,
      releaseDate: movie.releaseDate,
    });
    this.actors.update(r=> movie.actors);
    this.directors.update(r=> movie.directors);
  }

  private update() {
    this.blockUI();
    this.movieService.update(this.createMovie()).subscribe(() => {
      this.unblockUI();
      this.navigateToList();
    },
      error => {
        this.messageService.add({severity:'error', summary:error.error.title, detail:error.error.detail});

      });
  }

  private createMovie() {
    const movie = new Movie();
    movie.id = this.movieForm.get('id')?.value;
    movie.director = this.movieForm.get('director')?.value;
    movie.title = this.movieForm.get('title')?.value;
    movie.price = this.movieForm.get('price')?.value;
    movie.imageUrl = this.movieForm.get('imageUrl')?.value;
    movie.description = this.movieForm.get('description')?.value;
    movie.movieCondition = this.movieForm.get('movieCondition')?.value;
    movie.format = this.movieForm.get('format')?.value;
    movie.genre.id = this.movieForm.get('genre')?.value;
    movie.releaseDate = this.movieForm.get('releaseDate')?.value;
    movie.actors = this.actors();
    movie.directors = this.directors();
    return movie;
  }

  private blockUI() {
    this.blockedUI = true;
  }

  private unblockUI() {
    this.blockedUI = false;
  }

  addDirector(event: MatChipInputEvent): void {
    const value = (event.value || '').trim();
    console.log(value);
    // Add our fruit
    if (value) {
        const director = new Director();
        director.name = value;
      this.directors.update(fruits => [...fruits, director]);
    }
    // Clear the input value
    event.chipInput!.clear();
  }

  removeDirector(fruit: Director): void {
    this.directors.update(fruits => {
      const index = fruits.indexOf(fruit);
      if (index < 0) {
        return fruits;
      }
      fruits.splice(index, 1);
      this.announcer.announce(`Removed ${fruit.name}`).then();
      return [...fruits];
    });
  }

  addActor($event: MatChipInputEvent) {
    const value = ($event.value || '').trim();
    if (value) {
      const actor = new Actor();
      actor.name = value;
      this.actors.update(actors => [...actors, actor]);
    }
    $event.chipInput!.clear();
  }

  removeActor(actor: Actor) {
    this.actors.update(actors => {
      const index = actors.indexOf(actor);
      if (index < 0) {
        return actors;
      }
      actors.splice(index, 1);
      this.announcer.announce(`Removed ${actor.name}`).then();
      return [...actors];
    });
  }

}
