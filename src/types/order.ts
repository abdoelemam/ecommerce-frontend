export interface IOrder {
  _id: string;
  user: string;
  cartItems: {
    product: string;
    quantity: number;
    price: number;
  }[];
  totalPrice: number;
  status: 'pending' | 'completed' | 'cancelled';
}
