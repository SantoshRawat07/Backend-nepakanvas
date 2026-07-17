import { model, Schema, Types } from "mongoose";


export interface IPostPhoto {
  public_id: string;
  url: string;
}


export interface IComment {
  user: Types.ObjectId; 
  text: string;
  createdAt: Date;
}

export interface IPost {
  title: string;
  content: string;
  author: Types.ObjectId; 
  postPic: IPostPhoto[];   
  likes: Types.ObjectId[]; 
  comments: IComment[];    
  createdAt: Date;
  updatedAt: Date;
}


const postSchema = new Schema<IPost>(
  {
    title: { type: String, required: true, trim: true },
    content: { type: String, required: true },
    author: { type: Schema.Types.ObjectId, ref: "User", required: true },
    

    postPic: [
      {
        public_id: { type: String, required: true },
        url: { type: String, required: true },
      },
    ],
    
    likes: [
      { type: Schema.Types.ObjectId, ref: "User" }
    ],
    
    comments: [
      {
        user: { type: Schema.Types.ObjectId, ref: "User", required: true },
        text: { type: String, required: true },
        createdAt: { type: Date, default: Date.now },
      },
    ],
  },
  {
    timestamps: true, 
  }
);

export const postModel = model<IPost>("Posts", postSchema);