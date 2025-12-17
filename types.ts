export interface Shoe {
  id: number;
  name: string;
  brand: string;
  price: number;
  category: 'Running' | 'Casual' | 'Basketball' | 'Training';
  color: string;
  image: string;
  description: string;
}

export interface CartItem extends Shoe {
  quantity: number;
  size: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isLoading?: boolean;
}
