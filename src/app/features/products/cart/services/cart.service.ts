import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { Product } from '../../models/product.inteface';

@Injectable()
export class CartService {
  products: { product: Product; count: number }[] = [
    { product: { id: 1, name: 'Product D', price: 12 }, count: 5 },
  ];

  private $itemCount = new Subject<[id: number, count: number]>();
  itemCount$ = this.$itemCount.asObservable();

  constructor() {}

  addToCart(product: Product, count: number) {
    const existingProduct = this.products.find(
      (item) => item.product.id === product.id,
    );
    if (existingProduct) {
      existingProduct.count += count;
      this.$itemCount.next([product.id, existingProduct.count]);
    } else {
      this.products.push({ product, count });
      this.$itemCount.next([product.id, count]);
    }
  }

  deleteItem(id: number) {
    this.products = this.products.filter((p) => p.product.id !== id);
    this.$itemCount.next([id, 0]);
  }
}
