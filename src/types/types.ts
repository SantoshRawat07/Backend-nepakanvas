

export interface IUser {
  userName: string;
  email: string;
  role: Roles;
  password?: string;       
  googleId?: string;       
  avatar?: string;          
  isGoogleUser?: boolean;  
}

export enum Roles {
    Admin = "admin",
    User = "user"
}
