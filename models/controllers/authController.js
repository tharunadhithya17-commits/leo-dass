const User = require('../models/userModel');

// Register
const register = (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: "All fields required" });
    }

    if (User.findUser(username)) {
        return res.status(400).json({ message: "User already exists" });
    }

    User.addUser({ username, password });

    res.json({ message: "Registered successfully" });
};

// Login
const login = (req, res) => {
    const { username, password } = req.body;

    const user = User.findUser(username);

    if (!user || user.password !== password) {
        return res.status(401).json({ message: "Invalid username or password" });
    }

    res.json({ message: "Login successful" });
};

module.exports = {
    register,
    login
};