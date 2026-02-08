import mongoose, { Schema, Document } from "mongoose";


export interface UserInterface extends Document {
      handle: string
      name: string
      email: string
      password: string
      description: string
      image: string
      links: string
}

const UserSchema = new Schema  ({
      handle: {
            type: String,
            required: true,
            trim: true,
            lowercase: true,
            unique: true
      },
      name: {
            type: String,
            require: true,
            trim: true
      },
      email: {
            type: String,
            require: true,
            trim: true,
            unique: true,
            lowercase: true
      },
      password:  {
            type: String,
            require: true,
            trim: true
      },
      description: {
            type: String,
            default: ''
      },
      image: {
            type: String,
            default: ''
      },
      links: {
            type: String,
            default: '[]'
      }
});

export const User = mongoose.model<UserInterface>('User', UserSchema);
