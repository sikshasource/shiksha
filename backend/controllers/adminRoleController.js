import Role from "../models/Role.js";

// GET ALL ROLES
export const getRoles = async (req, res) => {
  try {
    const roles = await Role.find().sort({ isSystem: -1, name: 1 });
    res.json(roles);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE ROLE PERMISSIONS
export const updateRolePermissions = async (req, res) => {
  try {
    const { name } = req.params;
    const { permissions, description } = req.body;

    const update = {};
    if (permissions !== undefined) update.permissions = permissions;
    if (description !== undefined) update.description = description;

    const role = await Role.findOneAndUpdate({ name }, update, { new: true });
    if (!role) {
      return res.status(404).json({ message: "Role not found" });
    }

    res.json(role);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
