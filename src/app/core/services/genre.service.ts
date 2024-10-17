import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of} from 'rxjs';
import { Genre } from '../models/genre';
import { PageRequest } from '../../shared/utils/PageRequest';
import { queryGenreEndpoint } from '../../shared/config/api';


@Injectable({
  providedIn: 'root',
})
export class GenreService {
  genres: Genre[] = [
    { id: '285c2714-e93a-4a3a-aa6f-091fa520ba3b', name: 'Action', description: 'Action movies' },
    { id: '2', name: 'Comedy', description: 'Comedy movies' },
    { id: '3', name: 'Drama', description: 'Drama movies' },
    // Añade más géneros mockeados según sea necesario
  ];
  // private apiUrl = 'https://api-gateway-url.com/generos'; // Reemplaza con la URL de tu API Gateway

  constructor(private http: HttpClient) {}

  getGeneros(): Observable<Genre[]> {
    return of(this.genres);
  }
  /*getGeneros(): Observable<any> {
    return this.http.get(queryGenreEndpoint.findAll);
  }*/
}

