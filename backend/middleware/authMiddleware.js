
const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
    try {
        const token = req.header("Authorization");

        if (!token || !token.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Access denied no token provided"
            });
        }

        const actualToken = token.split(" ")[1];

        const decode = jwt.verify(
            actualToken,
            process.env.JWT_SECRET
        );

        req.user = decode;
        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid Token",
            error: error.message
        });
    }
};

module.exports = authMiddleware;
