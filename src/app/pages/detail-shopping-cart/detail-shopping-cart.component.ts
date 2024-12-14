import {Component, inject, OnInit} from '@angular/core';
import {Button} from "primeng/button";
import {MatLabel, MatPrefix} from "@angular/material/form-field";
import {ShoppingCart} from "../../core/models/shopping-cart";
import {ShoppingCartService} from "../../core/services/shopping-cart.service";
import {AuthService} from "../../core/services/auth.service";
import {InputNumberModule} from "primeng/inputnumber";
import {FormsModule} from "@angular/forms";
import {CurrencyPipe} from "@angular/common";
import {Router} from "@angular/router";
import {MovieService} from "../../core/services/movie.service";
import {MovieItem} from "../../core/models/movie-item";
import {MessageService} from "primeng/api";
import {ToastModule} from "primeng/toast";
import {MAT_DIALOG_DATA, MatDialog} from "@angular/material/dialog";
import {DetailPayComponent} from "../detail-pay/detail-pay.component";

@Component({
  selector: 'app-detail-shopping-cart',
  standalone: true,
  providers: [MessageService],
  imports: [
    Button,
    MatLabel,
    InputNumberModule,
    FormsModule,
    MatPrefix,
    CurrencyPipe,
    ToastModule
  ],
  templateUrl: './detail-shopping-cart.component.html',
  styleUrl: './detail-shopping-cart.component.css'
})
export class DetailShoppingCartComponent implements OnInit {
  shoppingCart: ShoppingCart = new ShoppingCart();
  readonly dialog = inject(MatDialog);

  openDialog(enterAnimationDuration: string, exitAnimationDuration: string): void {
    this.dialog.open(DetailPayComponent, {
      enterAnimationDuration,
      exitAnimationDuration,
    }).afterClosed().subscribe(r => {
      console.log(r);
      if (r) {
        this.messageService.add({severity: 'success', summary: 'Success', detail: 'Compra realizada con éxito'});
        //refhresh page by document dom
        setTimeout(() => {
          document.location.reload();
        }, 1000)
      }
    });
  }

  constructor(private shoppingCartService: ShoppingCartService,
              protected router: Router,
              private messageService: MessageService,
              private movieService: MovieService,
              private authService: AuthService) {
  }

  ngOnInit(): void {
    this.authService.sidenavFiltersVisible = false;
    this.shoppingCartService.getByUserId(<string>this.authService.getUserId()).subscribe(
      shoppingCart => {
        this.shoppingCart = shoppingCart;
      }
    );
  }

  executeAction(amount: number, movieItem: MovieItem) {
    if (movieItem.quantity > amount) {
      this.shoppingCartService.reduceStockMovieItem(this.shoppingCart.id, movieItem).subscribe(() => {
        this.messageService.add({
          severity: 'success',
          summary: 'Mensaje informativo',
          detail: 'Item reducido del carrito'
        });
        this.shoppingCartService.amountOfProductsInCart = this.shoppingCartService.amountOfProductsInCart - 1;
        this.ngOnInit();
      });
    } else {
      this.shoppingCartService.incrementMovieItem(this.shoppingCart.id, movieItem).subscribe(() => {
        this.messageService.add({
          severity: 'success',
          summary: 'Mensaje informativo',
          detail: 'Item agregado al carrito'
        });
        this.shoppingCartService.amountOfProductsInCart = this.shoppingCartService.amountOfProductsInCart + 1;
        this.ngOnInit();
      });
    }
  }


  deleteMovieItem(movieItem: MovieItem) {
    this.shoppingCartService.deleteMovieItem(this.shoppingCart.id, movieItem).subscribe(() => {
      this.messageService.add({severity: 'success', summary: 'Success', detail: 'Item eliminado del carrito'});
      this.shoppingCartService.getAmountOfProductsInCart(this.authService.getUserId()).subscribe(amount => {
        this.shoppingCartService.amountOfProductsInCart = amount;
      });
      this.shoppingCart.movieItems = this.shoppingCart.movieItems.filter(item => item.id !== movieItem.id);
    });
  }

  pay() {
    if (this.shoppingCart.movieItems.length === 0) {
      this.messageService.add({severity: 'error', summary: 'Error', detail: 'No hay items en el carrito'});
      return;
    }
    this.messageService.add({severity: 'success', summary: 'Cargando', detail: 'Enviando a la página de pago...'});
    //wait for two seconds
    setTimeout(() => {
      this.openDialog('0.5s', '0.5s');
    }, 1);


    //this.router.navigate(['/pay']).then();

  }

  getQuantity() {
    return this.shoppingCart.movieItems.map(item => item.quantity).reduce((a, b) => a + b, 0);
  }
}
