import { Component, Input } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { filter, find, from, map, Observable, switchMap } from 'rxjs';
import { Product } from '../../models/product.inteface';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-catalog-item',
  templateUrl: './catalog-item.component.html',
  styleUrl: './catalog-item.component.scss',
})
export class CatalogItemComponent {
  product$!: Observable<Product>;

  constructor(
    private ProductService: ProductService,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.product$ = this.route.params.pipe(
      map((params) => Number(params['id'])),
      switchMap((id) =>
        this.ProductService.getProducts().pipe(
          switchMap((products) => from(products)),
          filter((p) => p.id === id)
        )
      )
    );
  }
}
