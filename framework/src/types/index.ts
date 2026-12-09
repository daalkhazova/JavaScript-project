export interface UserCredentials {
  login: string;
  password: string;
}

export type MessageColor = 'gold' | 'green';

export interface StatusMessage {
  text: string;
  color: MessageColor;
}
