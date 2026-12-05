import express from "express"
import cors from "cors"
import { serve } from "inngest/express"
import { inngest } from "./lib/ingest.js"
import { functions } from "./lib/ingest.js"

const app = express()

app.use(express.json({limit: "16kb"}))
app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true
}))


app.use("/api/inngest", serve({client: inngest, functions }))

export { app }