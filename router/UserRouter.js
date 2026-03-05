const express = require('express');
const router = express.Router();

const { dataUser } = require("../data");

router.get("/", (req, res) => {
    res.json(dataUser);
});

router.get("/:username", (req, res) => {
    const user = dataUser.find(u => u.username === req.params.username);
    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }
    res.json(user);
});


router.post("/", (req, res) => {
    const newUser = {
        ...req.body,
        creationAt: new Date(),
        updatedAt: new Date()
    };
    dataUser.push(newUser);
    res.status(201).json(newUser);
});

module.exports = router;