const users = require("../data/users");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { randomUUID } = require("crypto");

const register = async (req, res, next) => {

    try {

        const { username, email, password } = req.body || {};

        if (typeof username !== "string" ||  typeof email !== "string" ||
           typeof password !== "string" ||
            !username.trim() || !email.trim()) {

            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (password.length < 8 || Buffer.byteLength(password) > 72) {
            return res.status(400).json({
                message: "Invalid password length"
            });
        }

        const userEmail = email.trim().toLowerCase();

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userEmail)) {
            return res.status(400).json({
                message: "Invalid emaill"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = users.find(u => u.email === userEmail);

        if (user) {
            return res.status(409).json({
                message: "User already exists"
            });
        }

        const newUser = {
            id: randomUUID(),
            username: username.trim(),
            email: userEmail,
            password: hashedPassword
        };

        users.push(newUser);

        res.status(201).json({
            message: "User registered successfully"
        });

    } catch (error) {
        next(error);
    }
};


const login = async (req, res, next) => {

    try {

        const { email, password } = req.body || {};

        if (typeof email !== "string" || typeof password !== "string" ||
            !email.trim() || !password ||
            Buffer.byteLength(password) > 72) {

            return res.status(400).json({
                message: "Valid email and password are required"
            });
        }

        const user = users.find(
            u => u.email === email.trim().toLowerCase()
        );

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const match = await bcrypt.compare(password, user.password);

        if (!match) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            { id: user.id },
            process.env.JWT_SECRET,
            { algorithm: "HS256", expiresIn: "1h" }
        );

        res.status(200).json({
            message: "Login successful",
            token: token
        });

    } catch (error) {
        next(error);
    }
};

module.exports = { register, login };