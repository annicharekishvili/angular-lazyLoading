import { Component } from '@angular/core';
import { Product } from '../models/product.inteface';
import { CartService } from './services/cart.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss',
  providers: [CartService],
})
export class CartComponent {
  productsInCart: { product: Product; count: number }[] = [];

  constructor(private cartService: CartService) {}

  ngOnInit() {
    this.productsInCart = this.cartService.products;
  }

  deleteItem(id: number) {
    this.cartService.deleteItem(id);
    this.productsInCart = this.cartService.products;
  }
}
