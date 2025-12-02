export interface Boat {
  id: string;
  name: string;
  type: 'Lancha' | 'Iate' | 'Veleiro';
  capacity: number;
  price: number;
  imageUrl: string;
  location: string;
  features: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  ERROR = 'ERROR',
  SUCCESS = 'SUCCESS'
}