import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {Injectable} from "@angular/core";
import {
  commandMoviesEndpoint,
  commandShoppingCartEndpoint,
  queryMoviesEndpoint,
  queryShoppingCartEndpoint
} from "../../shared/config/api";
import {PageRequest} from "../../shared/utils/PageRequest";
import {Movie} from "../models/movie";
import {Genre} from "../models/genre";
import {MovieItem} from "../models/movie-item";
import {ShoppingCart} from "../models/shopping-cart";


@Injectable({
  providedIn: 'root',
})
export class ShoppingCartService {
  amountOfProductsInCart: number = 0;
  constructor(private http: HttpClient) {

  }

  get(id: string): Observable<any> {
    return this.http.get(queryShoppingCartEndpoint.findById + id);
  }



  create(movie: Movie) {
    return this.http.post(commandShoppingCartEndpoint.create, movie);
  }

  update(movie: Movie) {
    return this.http.put(commandShoppingCartEndpoint.update, movie);
  }

  getAmountOfProductsInCart(userId: any):Observable<number> {
    return this.http.get<number>(queryShoppingCartEndpoint.amountOfProductsInCart + userId);
  }

  addProductToCart(userId: string, movieItem: MovieItem) {
    return this.http.put(commandShoppingCartEndpoint.addProductToCart + userId, movieItem);
  }

  getByUserId(userId: string): Observable<ShoppingCart> {
    return this.http.get<ShoppingCart>(queryShoppingCartEndpoint.findByUserId + userId);
  }

  reduceStockMovieItem(shoppingCartId: string, movieItemId: MovieItem): Observable<void> {
    return this.http.put<void>(commandShoppingCartEndpoint.baseUrl + shoppingCartId + '/items/decrease/', movieItemId);
  }
  incrementMovieItem(shoppingCartId: string, movieItemId: MovieItem): Observable<void> {
    return this.http.put<void>(commandShoppingCartEndpoint.baseUrl + shoppingCartId + '/items/increase/', movieItemId);
  }

  deleteMovieItem(id: string, movieItem: MovieItem) {
    return this.http.put<void>(commandShoppingCartEndpoint.baseUrl + id + '/items/delete/', movieItem);
  }
}
