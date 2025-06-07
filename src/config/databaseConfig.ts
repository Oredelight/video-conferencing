import mongoose from "mongoose";
import { Logger } from "winston";
import { DB_URL as dbUrl, DB_NAME as dbName } from "./env";

export default async (logger: Logger): Promise<mongoose.Mongoose> => {
    try {
        logger.info(dbUrl);
        return await mongoose.connect(`${dbUrl}/${dbName}?authSource=admin`);
    } catch (error) {
        logger.error("Database failed to connect", { error });
        throw error;
    }
};
