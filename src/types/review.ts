import { IUser } from "./user";

export interface IReview {
  _id: string;
  comment: string;
  rating: number; // 1-5
  productId: string;
  userId: Pick<IUser, "_id" | "fname" | "lname">; // Backend populates the User
  createdAt: string;
  updatedAt: string;
}
