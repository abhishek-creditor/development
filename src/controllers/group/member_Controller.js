const { v4: uuidv4 } = require('uuid');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();


exports.addMember = async (req, res) => {
  console.log("🔥 addMember endpoint hit");
  console.log("📦 Received body:", req.body);

  const { group_id, role } = req.body;
  const user_id = req.user.id; 

  if (!group_id || !role) {
    return res.status(400).json({ success: false, message: "Missing fields" });
  }

  try {
    const newMember = await prisma.group_member.create({
      data: {
        id: uuidv4(),
        user_id,
        group_id,
        role,
      },
    });

    res.status(201).json({ success: true, member: newMember });
  } catch (err) {
    console.error("❌ Error adding member:", err.message);
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getMembersByGroup = async (req, res) => {
  try {
    const { group_id } = req.params;

    const members = await prisma.group_member.findMany({
      where: { group_id },
      include: {
        user: true  // ✅ include related user details
      }
    });

    res.status(200).json({ success: true, data: members });
  } catch (err) {
    console.error("Error fetching group members:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.removeMember = async (req, res) => {
  try {
    const user_id = req.user?.id;
    const group_id = req.query.group_id;

    if (!user_id || !group_id) {
      return res.status(400).json({ success: false, message: "Missing fields" });
    }

    await prisma.group_member.delete({
      where: {
        user_id_group_id: {
          user_id,
          group_id,
        },
      },
    });

    res.status(200).json({ success: true, message: "Member removed" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
