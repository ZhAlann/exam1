const express = require("express");

const app = express();
const PORT = process.env.PORT || 4001;

app.use(express.json());

app.get("/", (req, res) => {
    res.json({ message: "Auth service running" });
});

app.get("/health", (req, res) => {
    res.status(200).json({ status: "ok", service: "auth-gateway" });
});

app.listen(PORT, () => {
    console.log(`Auth service running on port ${PORT}`);
});