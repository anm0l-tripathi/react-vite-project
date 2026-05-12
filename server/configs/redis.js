// configs/redis.js

import Redis from "ioredis";

let redis;

try {
    redis = new Redis(
        process.env.REDIS_URL ||
        "redis://default:cnzO6sikSW7JoEkUUecBpzUZE4Kh0711@redis-18847.crce281.ap-south-1-3.ec2.cloud.redislabs.com:18847"
    );

    // ✅ Successful connection
    redis.on("connect", () => {
        console.log("Redis connected successfully 🚀");
    });

    redis.on("ready", () => {
        console.log("Redis is ready to use ⚡");
    });

    // ❌ Error handling
    redis.on("error", (err) => {
        console.log("Redis not available, running without cache ❌");
    });

} catch (err) {
    console.log("Redis disabled ❌");
}

export default redis;