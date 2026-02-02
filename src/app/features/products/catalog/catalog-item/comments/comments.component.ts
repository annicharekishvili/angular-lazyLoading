import { Component, Input } from '@angular/core';
import { FormControl } from '@angular/forms';
import { switchMap, tap } from 'rxjs';
import { PComment } from '../../../models/product.inteface';
import { CommentsService } from './services/comments.service';

@Component({
  selector: 'app-comments',
  templateUrl: './comments.component.html',
  styleUrl: './comments.component.scss',
})
export class CommentsComponent {
  @Input() comments: PComment[] | undefined = [];
  @Input() productId!: number;
  addComment: FormControl = new FormControl();

  constructor(private commentsService: CommentsService) {}

  createComment() {
    this.commentsService
      .createComment({
        comment: this.addComment.value,
        productId: this.productId,
      })
      .pipe(
        switchMap((comment) =>
          this.commentsService.getCommentByProductId(this.productId).pipe(
            tap((comments) => (this.comments = comments)),
            tap((_) => this.addComment.reset()),
          ),
        ),
      )
      .subscribe();
  }

  deleteComment(id: number) {
    this.commentsService
      .deleteComment(id)
      .pipe(
        switchMap((comment) =>
          this.commentsService
            .getCommentByProductId(this.productId)
            .pipe(tap((comments) => (this.comments = comments))),
        ),
      )
      .subscribe();
  }
}
