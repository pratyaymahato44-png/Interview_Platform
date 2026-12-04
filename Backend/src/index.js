import "dotenv/config"
import { app } from "./app.js"
import express from "express"
import connectDB from "./db/index.js"
import fs from "node:fs"
import path from "node:path"

const PORT = process.env.PORT || 3000


const publicDir = path.join(process.cwd(), "public")

if(fs.existsSync(publicDir)){
    app.use(express.static(publicDir))

    app.get("/{*path}", (req,res,next) => {
        if(req.method !== "GET" && req.method !== "HEAD"){
            next()
            return
        }

        if(req.path.startsWith("/api") || req.path.startsWith("/webhooks")){
            next()
            return
        }

        res.sendFile(path.join(publicDir, "index.html"), (err) => next(err))
    })
}

connectDB()
.then(() => {
    app.listen(PORT , () => {
        console.log("\nServer is running at port : ", PORT)
    })
})
.catch((err) => {
    console.log("MONGO db connection failed !!!", err)
})



