import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {Injectable} from "@angular/core";
import {commandMoviesEndpoint, queryMoviesEndpoint} from "../../shared/config/api";
import {PageRequest} from "../../shared/utils/PageRequest";
import {Movie} from "../models/movie";
import {Genre} from "../models/genre";


@Injectable({
  providedIn: 'root',
})
export class MovieService {
  movies: Movie[] = [];
  constructor(private http: HttpClient) {

  }

  get(id: string): Observable<any> {
    return this.http.get(queryMoviesEndpoint.findById + id);
  }


  page(page: number, rows: number): Observable<any> {
    return this.http.get<any>(queryMoviesEndpoint.page, {
      params: {
        numberOfPage: page,
        rows: rows
      }
    });
  }


  allByTitle(title: string) {
    return this.http.get<any>(queryMoviesEndpoint.findByTitle + title,
      {});
  }

  create(movie: Movie) {
    return this.http.post(commandMoviesEndpoint.create, movie);
  }

  update(movie: Movie) {
    return this.http.put(commandMoviesEndpoint.update, movie);
  }

  findByGenre(name: string) {
    console.log(name);
    return this.http.get<any>(queryMoviesEndpoint.findByGenre + name);
  }
}
