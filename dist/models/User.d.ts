import mongoose, { Document } from 'mongoose';
export declare enum AccountType {
    BASIC = "basic",
    GOOGLE = "google"
}
export interface IUser extends Document {
    email: string;
    password?: string;
    firstName?: string;
    lastName?: string;
    profileImageString?: string;
    accountType: AccountType;
    isActivated: boolean;
}
export declare const User: mongoose.Model<IUser, {}, {}, {}, mongoose.Document<unknown, {}, IUser, {}> & IUser & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
