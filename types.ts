
export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface Expert {
  id: string;
  name: string;
  specialty: string;
  image: string;
  rating: number;
}

export interface UserProfile {
  name: string;
  lastName: string;
  email: string;
  phone: string;
  avatar: string;
  username: string;
}
