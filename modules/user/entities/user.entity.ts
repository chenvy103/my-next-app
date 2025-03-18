
export interface PublicUser {
  id?: number;
  name: string;
  username: string;
  email: string;
  isAdmin?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}
