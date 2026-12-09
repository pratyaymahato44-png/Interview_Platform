import mongoose, {Schema} from "mongoose";

const sessionSchema = new Schema({
    ploblem: {
        type: String,
        required: true,   
    },
    difficulty: {
        type: String,
        enum: ["easy", "medium", "hard"],
        required: true
    },
    host: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    participant: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null
    },
    status: {
        type: String,
        enum: ["active", "completed"],
        default: "active"
    },
    callId: {
        type: String,       // stream video call Id
        default: ""
    }
}, {timestamps: true})

export const Session = mongoose.model("Session", sessionSchema)