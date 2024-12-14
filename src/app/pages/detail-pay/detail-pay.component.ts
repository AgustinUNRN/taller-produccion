import {ChangeDetectionStrategy, ChangeDetectorRef, Component, inject, OnInit} from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from "@angular/material/dialog";
import {MatButton} from "@angular/material/button";
import {AuthService} from "../../core/services/auth.service";
import {ShoppingCartService} from "../../core/services/shopping-cart.service";
import {ShoppingCart} from "../../core/models/shopping-cart";
import {MatFormField, MatInput, MatLabel} from "@angular/material/input";
import {InputTextModule} from "primeng/inputtext";
import {FieldsetModule} from "primeng/fieldset";
import {MatList, MatListItem} from "@angular/material/list";
import {MovieItem} from "../../core/models/movie-item";
import {CurrencyPipe} from "@angular/common";
import {SaleService} from "../../core/services/sale.service";

@Component({
  selector: 'app-detail-pay',
  standalone: true,
  imports: [
    MatDialogContent,
    MatDialogTitle,
    MatDialogActions,
    MatButton,
    MatDialogClose,
    MatInput,
    InputTextModule,
    MatLabel,
    MatFormField,
    FieldsetModule,
    MatList,
    MatListItem,
    CurrencyPipe
  ], changeDetection: ChangeDetectionStrategy.OnPush,

  templateUrl: './detail-pay.component.html',
  styleUrl: './detail-pay.component.css'
})
export class DetailPayComponent implements OnInit {
  data = inject(MAT_DIALOG_DATA);

  readonly dialogRef = inject(MatDialogRef<DetailPayComponent>);
  userId: string;
  protected shoppingCart: ShoppingCart;


  constructor(protected authService: AuthService, private shoppingCartService: ShoppingCartService, private changeDetectorRef: ChangeDetectorRef,
              private saleService: SaleService) {
    this.userId = <string>authService.getUserId();
    this.shoppingCart = new ShoppingCart();
  }

  ngOnInit(): void {
    this.shoppingCartService.getByUserId(this.userId).subscribe(
      shoppingCart => {
        this.shoppingCart = shoppingCart;
        this.changeDetectorRef.detectChanges();
      }
    );
  }

  getPlural(tin: MovieItem) {
    return tin.quantity > 1 ? 's' : '';
  }

  generateSale() {
    this.saleService.create(this.shoppingCart).subscribe(
      () => {
        this.dialogRef.close(true);
      }
    );
  }
}
