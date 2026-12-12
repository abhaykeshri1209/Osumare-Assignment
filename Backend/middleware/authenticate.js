const jwt = require("jsonwebtoken");
const users = require("../data/users");

const authenticate = (req, res, next) => {

    const header = req.headers.authorization;

    if (!header || !header.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "token is required"
        });
    }

    const token = header.split(" ")[1];

    try {

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            { algorithms: ["HS256"] }
        );

        const user = users.find(u => u.id === decoded.id);

        if (!user) {
            return res.status(401).json({
                message: "user not found"
            });
        }

        req.user = { id: user.id };

        next();

    } catch (error) {

        res.status(401).json({
            message: "invalid or expired token"
        });
    }
};

module.exports = authenticate;