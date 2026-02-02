import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { loginGuard } from '../auth/guards/login.guard';

@NgModule({
  imports: [
    RouterModule.forChild([
      {
        path: '',
        redirectTo: 'products',
        pathMatch: 'full',
      },
      {
        path: '',
        component: DashboardComponent,
        canActivate: [loginGuard],
        children: [
          {
            path: 'products',
            loadChildren: () =>
              import('../features/products/products.module').then(
                (m) => m.ProductsModule,
              ),
          },
        ],
      },
    ]),
  ],
})
export class CoreRoutingModule {}
