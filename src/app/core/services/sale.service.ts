import {Injectable} from "@angular/core";
import {HttpClient} from "@angular/common/http";
import {ShoppingCart} from "../models/shopping-cart";
import {Purchase} from "../models/purchase";
import {Observable} from "rxjs";

@Injectable({
  providedIn: 'root',
})
export class SaleService {
  constructor(private httpClient: HttpClient) {
  }

  create(shoppingCart: ShoppingCart) {
    return this.httpClient.post('http://localhost:9500/command-sales', shoppingCart);
  }

  findAllByUserId(userId: string): Observable<Purchase[]> {
    return this.httpClient.get<Purchase[]>('http://localhost:9500/query-sales/history/' + userId);
  }
}
