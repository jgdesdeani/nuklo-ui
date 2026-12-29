export interface AuthenticatedUser {
  readonly id: string;
  readonly email: string;
}

export interface AuthPort {
  getCurrentUser(): Promise<AuthenticatedUser | null>;
}
