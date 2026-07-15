import mongoose from "mongoose";
import app from "./app";
import ErrorMiddleware from "./src/middleware/error.middleware";
import { config } from "dotenv";
config()

app.use(ErrorMiddleware)

mongoose.connect(process.env.MONGO_URI!).then(() => {

    const PORT = 3000
    app.listen(PORT, () => {
        console.log("server running!!")
    })
}).catch((err) => {
    console.log(err)
    process.exit(1)
})