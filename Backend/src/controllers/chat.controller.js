import { chatClient } from "../lib/stream.js";
import { ApiError } from "../utils/apiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";


const getStreamToken = asyncHandler(async(req, res) => {
    const token = chatClient.createToken(req.user.clerkId)

    if(!token){
        throw new ApiError(401, "Token is not be generated")
    }

    res.status(200).json({
        token,
        userId: req.user.clerkId,
        userName: req.user.name,
        userImage: req.user.image
    })
})

export { getStreamToken }