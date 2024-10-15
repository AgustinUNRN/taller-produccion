import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Genre } from '../models/genre';
import { PageRequest } from '../../shared/utils/PageRequest';
import { queryGenreEndpoint } from '../../shared/config/api';


@Injectable({
  providedIn: 'root',
})
export class GenreService {
  genres: Genre[] = [];
 // private apiUrl = 'https://api-gateway-url.com/generos'; // Reemplaza con la URL de tu API Gateway

  constructor(private http: HttpClient) {}

  getGeneros(): Observable<any> {
    return this.http.get(queryGenreEndpoint.findAll);
  }
}

