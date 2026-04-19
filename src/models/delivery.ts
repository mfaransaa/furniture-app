export interface Delivery {
  id: number;
  item: string;
  status: 'pending' | 'shipped' | 'delivered';
  customerName: string;
}