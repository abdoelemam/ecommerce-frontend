export interface IUser {
  _id: string;
  fname: string;
  lname: string;
  username: string;
  email: string;
  phone?: string;
  role: 'user' | 'admin';
  isVerified: boolean;
  DOB?: string;
  gender?: 'male' | 'female';
  age?: number;
}
