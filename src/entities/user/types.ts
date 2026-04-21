export type UserRole = 'admin' | 'manager';

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
}
