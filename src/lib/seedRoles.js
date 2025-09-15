// src/lib/seedRoles.js
const Role = require("../models/Role");

async function seedRoles() {
  const roles = [
    { roleName: "Customer", access: ["Create", "View"] },
    { roleName: "NurseryOwner", access: ["Create", "Update", "Delete", "View"] },
  ];

  for (const role of roles) {
    const exists = await Role.findOne({ roleName: role.roleName });
    if (!exists) {
      await Role.create(role);
      console.log(`✅ Role created: ${role.roleName}`);
    }
  }
}

module.exports = { seedRoles };