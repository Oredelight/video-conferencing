import dotenv from 'dotenv';
dotenv.config();

export const PORT = process.env.BACKEND_SERVER_PORT || 3000;
export const DB_URL = process.env.DB_URL!;
export const DB_NAME = process.env.DB_NAME!;
export const JWT_SECRET = process.env.SECRET_KEY!;
export const JWT_EXPIRATION = Number(process.env.ACCESS_TOKEN_EXPIRE_MINUTES!);
export const REFRESH_TOKEN_EXPIRATION = Number(process.env.REFRESH_TOKEN_EXPIRE_DAYS!);
export const REDIS_URL = process.env.REDIS_URL!;
