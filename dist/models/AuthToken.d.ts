import mongoose, { Document } from 'mongoose';
export interface IAuthToken extends Document {
    userId: mongoose.Types.ObjectId;
    token: string;
    isValid: boolean;
    createdAt: Date;
    expiresAt: Date;
}
export declare const AuthToken: mongoose.Model<IAuthToken, {}, {}, {}, mongoose.Document<unknown, {}, IAuthToken, {}> & IAuthToken & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
