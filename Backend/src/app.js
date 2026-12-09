import express from "express"
import cors from "cors"
import { serve } from "inngest/express"
import { inngest } from "./lib/ingest.js"
import { functions } from "./lib/ingest.js"
import { clerkMiddleware } from "@clerk/express"

const app = express()

app.use(express.json({limit: "16kb"}))
app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true
}))

app.use(clerkMiddleware())




app.use("/api/inngest", serve({client: inngest, functions }))


import chatRouter from "./routes/chat.route.js"
import sessionRouter from "./routes/session.route.js"

app.use("/api/chat", chatRouter)
app.use("/api/sessions", sessionRouter)

export { app }