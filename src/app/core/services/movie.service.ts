import { HttpClient } from "@angular/common/http";
import {Observable} from "rxjs";
import {Injectable} from "@angular/core";
import {queryMoviesEndpoint} from "../../shared/config/api";
import {PageRequest} from "../../shared/utils/PageRequest";
import {Movie} from "../models/movie";


@Injectable({
  providedIn: 'root',
})
export class MovieService {
  movies: Movie[] = [];
  constructor(private http: HttpClient) {

  }

  findByName(description: string, rows: number, pageNumber: number): Observable<PageRequest> {
    return this.http.get<PageRequest>(queryMoviesEndpoint.findByDescription + description, {
      params: {
        rows: rows,
        page: pageNumber
      }
    });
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

  allByCommerce(id: string, rows: number, pageNumber: number) {
    return this.http.get<any>(queryMoviesEndpoint.findByCommerce + id,
      {
        params: {
          rows: rows,
          page: pageNumber
        }
      }
    );
  }

  allByCategory(id: string, rows: number, pageNumber: number) {
    return this.http.get<any>(queryMoviesEndpoint.findByCategory + id,
      {
        params: {
          rows: rows,
          page: pageNumber
        }
      });
  }

  allByBrand(name: string, rows: number, pageNumber: number) {
    return this.http.get<any>(queryMoviesEndpoint.findByCategory + name,
      {
        params: {
          rows: rows,
          page: pageNumber
        }
      });

  }


}
