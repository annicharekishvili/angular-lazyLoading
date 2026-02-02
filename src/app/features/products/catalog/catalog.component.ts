import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { Product } from '../models/product.inteface';
import { ProductService } from '../services/product.service';
import { CatalogService } from './services/catalog.service';

@Component({
  selector: 'app-catalog',
  templateUrl: './catalog.component.html',
  styleUrl: './catalog.component.scss',
  providers: [CatalogService],
})
export class CatalogComponent {
  products$!: Observable<Product[]>;

  counter: any;

  constructor(
    private productService: ProductService,
    private catalogService: CatalogService,
  ) {}

  ngOnInit() {
    this.products$ = this.productService.getProducts();
    this.counter = this.catalogService.counter;
  }
}
