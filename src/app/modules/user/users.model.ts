import { model, Schema } from "mongoose";
import { IRole, type IAuth, type IUser } from "./user.interface.js";

const authSchema = new Schema<IAuth>({
    provider: { type: String, required: true },
    providerId: { type: String, required: true }
})

const userSchema = new Schema<IUser>({
    name: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, required: false },
    picture: { type: String, required: false },
    phoneNumber: { type: String, required: false },
    address: { type: String, required: false },
    isdeleted: { type: Boolean, required: false },
    isactive: { type: String, required: false },
    isverified: { type: Boolean, required: false },
    role: { type: String, enum: Object.values(IRole), default: IRole.USER,required: true },
    auths: { type: [authSchema],required: true },
})


export const User = model<IUser>("User", userSchema)