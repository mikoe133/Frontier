export interface User {
  id: string;
  username: string;
  roles?: string[];
}

export interface AuthState {
  token: string | null;
  user: User | null;
}
