
export interface Game {
  id: string;
  title: string;
  genre: string;
  rating: number;
  thumbnail: string;
  description: string;
  developer: string;
  releaseDate: string;
  iframeUrl: string;
}

export type Theme = 'dark' | 'light';

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
