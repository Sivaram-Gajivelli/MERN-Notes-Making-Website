import mongoose from "mongoose"
import dotenv from "dotenv"

dotenv.config()

const URI = process.env.MONGO_URI

const connectDB = async () => {
    try {
        await mongoose.connect(URI)
        .then(() => console.log("Connected to MongoDB!"))
        .catch(err => console.error(err))
    } catch (error) {
        console.error("Error connecting to MONGODB", error)
    }
}

export default connectDB