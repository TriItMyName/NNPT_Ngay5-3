const express = require('express');
const router = express.Router();

const { dataRole, dataUser } = require("../data");

router.get("/", (req, res) => {
  res.json(dataRole);
});

router.get("/:id", (req, res) => {
    const role = dataRole.find(r => r.id === req.params.id);
    if (!role) {
        return res.status(404).json({ message: "Role not found" });
    }
    res.json(role);
});

router.post("/", (req, res) => {
    const newRole = {
        id: "r" + (dataRole.length + 1),
        ...req.body,
        creationAt: new Date(),
        updatedAt: new Date()
    };
    dataRole.push(newRole);
    res.status(201).json(newRole);
});

router.put("/:id", (req, res) => {
    const role = dataRole.find(r => r.id === req.params.id);
    if (!role) {
        return res.status(404).json({ message: "Role not found" });
    }
    if (!req.body || typeof req.body !== "object") {
        return res.status(400).json({ message: "Invalid request body" });
    }
    Object.assign(role, req.body);
    role.updatedAt = new Date();
    res.json(role);
});

router.delete("/:id", (req, res) => {
    const index = dataRole.findIndex(r => r.id === req.params.id);
    if (index === -1) {
        return res.status(404).json({ message: "Role not found" });
    }
    dataRole.splice(index, 1);
    res.json({message: "Deleted"});
});

router.get("/:id/users", (req, res) => {
    const users = dataUser.filter(u => u.role.id === req.params.id);
    res.json(users);
});

module.exports = router;