import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable, of} from 'rxjs';
import {Genre} from '../models/genre';
import {PageRequest} from '../../shared/utils/PageRequest';
import {commandGenreEndpoint, queryGenreEndpoint} from '../../shared/config/api';


@Injectable({
  providedIn: 'root',
})
export class GenreService {


  // private apiUrl = 'https://api-gateway-url.com/generos'; // Reemplaza con la URL de tu API Gateway

  constructor(private http: HttpClient) {
  }

  getGeneros(): Observable<Genre[]> {
    return this.http.get<Genre[]>(queryGenreEndpoint.findAll);
  }

  /*getGeneros(): Observable<any> {
    return this.http.get(queryGenreEndpoint.findAll);
  }*/
  get(id: string): Observable<Genre> {
    return this.http.get<Genre>(queryGenreEndpoint.findById + id);
  }

  create(genre: Genre) {
    return this.http.post(commandGenreEndpoint.url, genre);
  }

  update(genre: Genre) {
    return this.http.put(commandGenreEndpoint.url, genre);
  }

  delete(id: string) {
      return this.http.delete(commandGenreEndpoint.url + '/' + id);
  }
}

