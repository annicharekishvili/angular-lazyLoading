import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../../../../../environments/environments.development';
import { CreateComment, PComment } from '../../../../models/product.inteface';

@Injectable({
  providedIn: 'root',
})
export class CommentsService {
  apiUrl = `${environment.apiUrl}/comments`;
  authToken = 'dufhdfuhdfhdjfidjife738438747384734748gr48yh';

  constructor(private http: HttpClient) {}

  getComments() {
    return this.http.get(this.apiUrl, {
      headers: new HttpHeaders({ authorization: 1233 }),
    });
  }

  getCommentByProductId(productId: number) {
    return this.http.get<PComment[]>(this.apiUrl + '?productId=' + productId);
  }

  createComment(data: CreateComment) {
    return this.http.post<CreateComment>(this.apiUrl, data);
  }

  updateComment(commentId: number) {}

  deleteComment(commentId: number) {
    const url = `${this.apiUrl}/${commentId}`;
    return this.http.delete(url);
  }
}
