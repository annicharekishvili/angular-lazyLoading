import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable()
export class CatalogService {
  counter = new BehaviorSubject<number>(0);

  constructor() {}

  addCount(count: number) {
    this.counter.next(count + this.counter.value);
  }
}
