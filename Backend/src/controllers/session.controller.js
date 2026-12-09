import { chatClient, streamClient } from "../lib/stream.js";
import { Session } from "../models/session.model.js";
import { ApiError } from "../utils/apiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";



const createSession = asyncHandler(async (req, res) => {
    try {
        const { problem, difficulty } = req.body
        const userId = req.user._id
        const clerkId = req.user.clerkId

        if (!problem || !difficulty) {
            throw new ApiError(400, "Ploblem and difficulty are required")
        }

        const callId = `session_${Date.now()}_${Math.random().toString(36).substring(7)}`

        const session = await Session.create({
            problem,
            difficulty,
            host: userId,
            callId
        })

        await streamClient.video.call("default", callId).getOrCreate({
            data: {
                created_by_id: clerkId,
                custom: { problem, difficulty, sessionId: session._id.toString() }
            }
        })

        const channel = chatClient.channel("messaging", callId, {
            name: `${problem}_${session}`,
            created_by_id: clerkId,
            members: [clerkId]
        })

        await channel.create()

        res.status(200).json({ session })
    } catch (error) {
        console.log("Error in create session controller", error)
        throw error
    }
})

const getActiveSessions = asyncHandler(async (req, res) => {
    try {
        const sessions = await Session.find({ status: "active" })
            .populate("host", "fullname profileImage email clerkId")
            .sort({ createdAt: -1 })
            .limit(20)

        res.status(200).json({ sessions })
    } catch (error) {
        console.log("Error in getActive session controller", error)
        throw error
    }
})

const getMyRecentSessions = asyncHandler(async (req, res) => {
    try {
        const userId = req.user._id

        const sessions = await Session.find({
            status: "completed",
            $or: [{ host: userId }, { participant: userId }]
        }).sort({ createdAt: -1 })
            .limit(20)

        res.status(201).json({ sessions })
    } catch (error) {
        console.log("Error in getMyRecentSession controller", error)
        throw error
    }
})

const getSessionById = asyncHandler(async (req, res) => {
    try {
        const { id } = req.params

        const session = await Session.findById(id)
            .populate("host", "fullname email profileImage clerkId")
            .populate("participant", "fullname email profileImage clerkId")

        if (!session) {
            throw new ApiError(404, "Session not found")
        }

        res.status(200).json({ session })

    } catch (error) {
        console.log("Error in getSessionById controller", error)
        throw error
    }
})

const joinSession = asyncHandler(async (req, res) => {
    try {
        const { id } = req.params

        const userId = req.user._id
        const clerkId = req.user.clerkId

        const session = await Session.findById(id)

        if (!session) {
            throw new ApiError(404, "Seesion not found")
        }

        if (session.status !== "active") {
            throw new ApiError(401, "Connot join a completed Session")
        }

        if (session.host.toString() === userId.toString()) {
            throw new ApiError(401, "Host cannot join their own session as participant")
        }

        if (session.participant) {
            throw new ApiError(402, "Session is Full")
        }

        session.participant = userId
        await session.save()

        const channnel = chatClient.channel("messaging", session.callId)
        await channnel.addMembers(clerkId)

        res.status(200).json({ session })
    } catch (error) {
        console.log("Error in join Session controller", error);
        throw error
    }
})

const endSession = asyncHandler(async (req, res) => {
    try {
        const { id } = req.params
        const userId = req.user._id

        const session = Session.findById(id)

        if (!session) {
            throw new ApiError(404, "Session not Found")
        }

        if (session.host.toString() !== userId.toString()) {
            throw new ApiError(403, "Only host can end the session")
        }

        if (session.status === "completed") {
            throw new ApiError(400, "Session already completed")
        }


        const call = streamClient.video.call("default", session.callId)
        await call.delete({ hard: true })

        const channel = chatClient.channel("messaging", session.callId)
        await channel.delete()

        session.status = "completed"
        await session.save()

        res.status(200).json({ session, message: "Session ended Successfully" })
    } catch (error) {
        console.log("Error in endSession controller", error);
        throw error
    }
})

export {
    createSession,
    getActiveSessions,
    getMyRecentSessions,
    getSessionById,
    joinSession,
    endSession
}