import { getAuth } from '@clerk/express'
import { User } from '../models/user.model.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import { ApiError } from '../utils/apiError.js'

export const protectRoute = asyncHandler(async (req, res, next) => {

        const clerkId = getAuth(req)

        if (!clerkId) {
            throw new ApiError(401, "Unauthorized - Invalid Token")
        }

        const user = await User.findOne({ clerkId })

        if (!user) {
            throw new ApiError(404, "User not Found")
        }

        req.user = user

        next() 
})
