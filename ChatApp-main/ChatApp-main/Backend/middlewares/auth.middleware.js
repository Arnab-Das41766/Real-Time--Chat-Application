import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";

// Middleware to verify JWT Token
export const verifyJWT = asyncHandler(async (req, _, next) => {
  try {
    // console.log(req.cookies.accessToken)
    const token = req.cookies?.accessToken || req.headers.authorization?.split(' ')[1];

    if (!token) {
      throw new ApiError(401, "Unauthorized request: No token provided.");
    }

    const decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

    if (!decodedToken?._id) {
      throw new ApiError(401, "Invalid Access Token: Token does not contain user ID.");
    }

    const user = await User.findById(decodedToken._id).select("-password -refreshToken");

    if (!user) {
      throw new ApiError(401, "Invalid Access Token: User not found.");
    }

    req.user = user;
    next();
  } catch (error) {
    console.error("JWT Verification Failed:", error);
    throw new ApiError(401, error?.message || "Invalid Access Token.");
  }
});
