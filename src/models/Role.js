// src/models/Role.js
const mongoose = require("mongoose");

const RoleSchema = new mongoose.Schema({
  roleName: { type: String, required: true, unique: true },
  access: [{ type: String, enum: ["Create", "Update", "Delete", "View"] }],
});

module.exports = mongoose.models.Role || mongoose.model("Role", RoleSchema);