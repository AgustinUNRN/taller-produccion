import {MovieItem} from "./movie-item";
import {Status} from "./status";

export class ShoppingCart{
  movieItems: MovieItem[] = [];
  userId: string ='';
  status: Status = Status.INACTIVE;
  id: string = '';
  price: number = 0;
}
