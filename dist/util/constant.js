import dotenv from "dotenv";
dotenv.config();
export const PORTS = {
    REDIS: process.env.REDIS_PORT,
    SERVER: process.env.SERVER_PORT,
};
