import mongoose from "mongoose";
import {Schema , Model, Document} from "mongoose";

export interface IUser extends Document{
    name: string;
    email: string;
    passwordHash: string;
    createdAt: Date;
    updatedAt: Date;
}

const userSchema = new Schema<IUser>({
    name:{ type: String , required: true , trim: true },
    email: {type : String , required: true , unique: true , index: true , lowercase:true},
    passwordHash:{ type: String , required: true  },
},{
    timestamps: true
})

export const User: Model<IUser> = mongoose.model<IUser>('User' , userSchema);

export default User;



