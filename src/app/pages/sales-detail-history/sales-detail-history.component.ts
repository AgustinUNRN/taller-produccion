import {Component, OnInit} from '@angular/core';
import {Purchase, PurchaseItem} from "../../core/models/purchase";
import {SaleService} from "../../core/services/sale.service";
import {AuthService} from "../../core/services/auth.service";
import {Button} from "primeng/button";
import {TagModule} from "primeng/tag";
import {DatePipe, DecimalPipe, NgClass, NgForOf} from "@angular/common";
import {DataViewModule} from 'primeng/dataview';
import {PaginatorModule} from "primeng/paginator";
import {ToastModule} from "primeng/toast";
import {MatDialog} from "@angular/material/dialog";
import {DetailtProductItemsComponent} from "../detailt-product-items/detailt-product-items.component";

@Component({
  selector: 'app-sales-detail-history',
  standalone: true,
  imports: [
    Button,
    TagModule,
    NgClass,
    NgForOf,
    DataViewModule,
    DecimalPipe,
    PaginatorModule,
    ToastModule,
    DatePipe
  ],
  templateUrl: './sales-detail-history.component.html',
  styleUrl: './sales-detail-history.component.css'
})
export class SalesDetailHistoryComponent implements OnInit {
  purchases: Purchase[] = [];

  constructor(private saleService: SaleService, private authService: AuthService,
              private dialog: MatDialog,
  ) {


  }

  ngOnInit(): void {
    this.authService.sidenavFiltersVisible = false;

    this.saleService.findAllByUserId(<string>this.authService.getUserId()).subscribe(r => {
        console.log(r);
        this.purchases = r;
      },
      error => {
        console.log(error);
      })
  }

  calculateAmountOfProducts(purchase: Purchase) {
    return purchase.items.length;
  }

  viewProducts(items: PurchaseItem[]) {
    const dialogRef = this.dialog.open(DetailtProductItemsComponent, {
      width: '80%',
      data: {items: items},
    });
  }
}
