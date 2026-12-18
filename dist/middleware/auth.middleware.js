import jwt from "jsonwebtoken";
import config from "../config/index.js";
const auth = (req, res, next) => {
    const authHeader = req.headers.authorization;
    // console.log("authheader",authHeader)
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            success: false,
            message: "Unauthorized",
        });
    }
    const token = authHeader.split(" ")[1];
    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Token is required",
        });
    }
    try {
        const decoded = jwt.verify(token, config.jwt_secret);
        res.locals.user = decoded;
        // console.log("decoded",decoded)
        next();
    }
    catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token",
        });
    }
};
export default auth;
//# sourceMappingURL=auth.middleware.js.map