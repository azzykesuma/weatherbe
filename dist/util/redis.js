import { Redis } from "ioredis";
import dotenv from "dotenv";
import { PORTS } from "./constant.js";
dotenv.config();
if (!process.env.REDIS_HOST || !process.env.REDIS_PORT) {
    throw new Error("REDIS_HOST and REDIS_PORT must be set");
}
const redis = new Redis({
    host: PORTS.SERVER,
    port: parseInt(process.env.REDIS_PORT),
});
export default redis;
