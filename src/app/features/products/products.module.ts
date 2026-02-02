import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CartComponent } from './cart/cart.component';
import { CatalogItemComponent } from './catalog/catalog-item/catalog-item.component';
import { CommentsComponent } from './catalog/catalog-item/comments/comments.component';
import { CatalogComponent } from './catalog/catalog.component';
import { loginGuard } from '../../auth/guards/login.guard';

@NgModule({
  declarations: [
    CatalogComponent,
    CatalogItemComponent,
    CartComponent,
    CommentsComponent,
  ],
  imports: [
    CommonModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule,
    RouterModule,
    RouterModule.forChild([
      {
        path: '',
        component: CatalogComponent,
      },
      {
        path: ':id',
        component: CatalogItemComponent,
        data: { isAdmin: true },
        canActivate: [loginGuard],
      },
    ]),
  ],
  exports: [CatalogComponent, CatalogItemComponent, CartComponent],
})
export class ProductsModule {}
