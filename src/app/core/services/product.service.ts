import { HttpClient } from "@angular/common/http";
import {Observable} from "rxjs";
import {Injectable} from "@angular/core";
import {queryProductsEndpoint} from "../../shared/config/api";
import {PageRequest} from "../../shared/utils/PageRequest";


@Injectable({
  providedIn: 'root',
})
export class ProductService {
  constructor(private http: HttpClient) {

  }

  findByName(description: string, rows: number, pageNumber: number): Observable<PageRequest> {
    return this.http.get<PageRequest>(queryProductsEndpoint.findByDescription + description, {
      params: {
        rows: rows,
        page: pageNumber
      }
    });
  }


  get(id: string): Observable<any> {
    return this.http.get(queryProductsEndpoint.findById + id);
  }


  page(page: number, rows: number): Observable<any> {
    return this.http.get<any>(queryProductsEndpoint.page, {
      params: {
        page: page,
        size: rows
      }
    });
  }

  allByCommerce(id: string, rows: number, pageNumber: number) {
    return this.http.get<any>(queryProductsEndpoint.findByCommerce + id,
      {
        params: {
          rows: rows,
          page: pageNumber
        }
      }
    );
  }

  allByCategory(id: string, rows: number, pageNumber: number) {
    return this.http.get<any>(queryProductsEndpoint.findByCategory + id,
      {
        params: {
          rows: rows,
          page: pageNumber
        }
      });
  }

  allByBrand(name: string, rows: number, pageNumber: number) {
    return this.http.get<any>(queryProductsEndpoint.findByCategory + name,
      {
        params: {
          rows: rows,
          page: pageNumber
        }
      });

  }


}
