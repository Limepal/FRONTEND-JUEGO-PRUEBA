export interface Game {
  id: string;
  title: string;
  price: number;
  imageUrl: string;
}

export interface CartItem extends Game {
  quantity: number;
}

export interface User {
  username: string;
  email: string;
}