interface User {
  name: string;
  email: string;
  password: string;
}

export interface UserState {
  users: User[];
  currentUser: Omit<User, "password"> | null;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}
