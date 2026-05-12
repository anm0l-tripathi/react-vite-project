import jwt from "jsonwebtoken";
import User from "../models/User.js";

const protect = async (req, res, next) => {
    const token = req.headers.authorization;

    console.log("TOKEN:", req.headers.authorization);

    if (!token) {
        return res.json({ success: false, message: "Not authorized" });
    }

    try {
        // ✅ verify token (not decode)
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const userId = decoded.id;

        if (!userId) {
            return res.json({ success: false, message: "Not authorized" });
        }

        req.user = await User.findById(userId).select("-password");

        next();
    } catch (error) {
        return res.json({ success: false, message: "Not authorized" });
    }
};

export default protect;