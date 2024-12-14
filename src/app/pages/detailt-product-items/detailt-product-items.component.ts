import {Component, inject, model, OnInit} from '@angular/core';
import {DataViewModule} from "primeng/dataview";
import {PurchaseItem} from "../../core/models/purchase";
import {MAT_DIALOG_DATA, MatDialogContent, MatDialogRef} from "@angular/material/dialog";
import {Button} from "primeng/button";
import {DecimalPipe, NgClass, NgForOf} from "@angular/common";
import {PaginatorModule} from "primeng/paginator";
import {TagModule} from "primeng/tag";
import {ToastModule} from "primeng/toast";
import {MessageService} from "primeng/api";
import {AuthService} from "../../core/services/auth.service";
import {ScrollPanelModule} from "primeng/scrollpanel";

@Component({
  selector: 'app-detailt-product-items',
  standalone: true,
  imports: [
    DataViewModule,
    Button,
    NgForOf,
    DecimalPipe,
    PaginatorModule,
    TagModule,
    ToastModule,
    NgClass,
    ScrollPanelModule,
    MatDialogContent
  ],
  providers: [MessageService],
  templateUrl: './detailt-product-items.component.html',
  styleUrl: './detailt-product-items.component.css'
})
export class DetailtProductItemsComponent implements OnInit {
  readonly dialogRef = inject(MatDialogRef<DetailtProductItemsComponent>);
  readonly data = inject<any>(MAT_DIALOG_DATA);
   items: PurchaseItem[] = []

  constructor(    private authService: AuthService,
  ) {

  }

  ngOnInit(): void {
    this.items = this.data.items;
  this.authService.sidenavFiltersVisible = false;
  }


}
