import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environments.development';
import { Product } from '../models/product.inteface';
import {
  concatMap,
  from,
  map,
  mergeMap,
  Observable,
  switchMap,
  toArray,
} from 'rxjs';
import { CommentsService } from '../catalog/catalog-item/comments/services/comments.service';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  apiUrl = `${environment.apiUrl}/products`;
  authToken = 'dufhdfuhdfhdjfidjife738438747384734748gr48yh';

  constructor(
    private http: HttpClient,
    private commentsService: CommentsService,
  ) {}

  getProducts(): Observable<Product[]> {
    return this.http
      .get<Product[]>(this.apiUrl, {
        headers: new HttpHeaders({ authorization: this.authToken }),
      })
      .pipe(
        switchMap((products) => from(products)),
        concatMap((product) =>
          this.commentsService.getCommentByProductId(product.id).pipe(
            map((comments) => {
              return { ...product, comments: comments };
            }),
          ),
        ),
        toArray(),
      );
  }
}
