export interface Product {
  id: number;
  name: string;
  price: number;
  comments?: PComment[];
}

export interface PComment {
  id: number;
  productId: number;
  comment: string;
}

export interface CreateComment {
  comment: string;
  productId: number;
}
