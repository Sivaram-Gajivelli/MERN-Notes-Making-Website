import ratelimit from "../config/upstash.js";

const rateLimiter = async (req, res, next) => {
    try {
        const {success} = await ratelimit.limit("sweet-monarch-11243")

        if(!success) {
            return res.status(429).json({
                message: "Too many requests",
            })
        }

        next()
    } catch (error) {
      console.log("Rate limit error", error)  
      next(error)
    }
}

export default rateLimiter