export class PurchaseItem {
  id!: number;
  title!: string;
  price!: number;
  quantity!: number;
  totalPrice!: number;
  imageUrl!:string;
}

export class Purchase {
  id!: number;
  createdOn!: Date;
  totalPrice!: number;
  items!: PurchaseItem[];
}
