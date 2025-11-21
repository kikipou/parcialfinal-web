export type Product = {
    title: string;
    price: string;
    category: string;
    description: string;
    image: string;
}

export interface InitialState {
  products: Product[];
  cart: Product[];
}