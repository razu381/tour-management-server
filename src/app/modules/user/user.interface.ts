import type { Types } from "mongoose";

export enum IRole{
    SUPER_ADMIN = "SUPER_ADMIN",
    ADMIN = "ADMIN",
    USER = "USER",
    GUIDE="GUIDE"
}

export interface IAuth{
    provider: string;
    providerId: string;
}

export interface IIsActive{
    ACTIVE: "ACTIVE",
    INACTIVE: "INACTIVE",
    BLOCKED: "BLOCKED"
}

export interface IUser {
    name: string;
    email: string;
    password?: string;
    picture?: string;
    phoneNumber?: string;
    address?: string;
    isdeleted?: boolean;
    isactive?: IIsActive;
    isverified?: boolean;

    role: IRole;
    auths: IAuth[];
    bookings?: Types.ObjectId[];
    guides? : Types.ObjectId[]

}