export interface User {
  _id: number;
  name: string;
}

export interface Review {
  _id: number;
  userId: number;
  rating: number;
  comment: string;
}

export interface ReviewWithUser extends Review {
  userName: string;
}