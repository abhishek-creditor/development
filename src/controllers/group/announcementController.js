const announcementDAO = require('../../dao/group_feature/announcement.dao');
const { successResponse, errorResponse } = require('../../utils/apiResponse');
const messages = require('../../utils/messages');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Create Announcement
module.exports.createAnnouncement = async (req, res) => {
  try {
    const { group_id, user_id, title, content, media_url } = req.body;

    // Basic validation
    if (!group_id || !user_id || !title || !content) {
      return errorResponse(req, res, 400, messages.MISSING_REQUIRED_FIELDS);
    }

    const newAnnouncement = await announcementDAO.createAnnouncement({
      group_id,
      user_id,
      title,
      content,
      media_url,
    });

    return successResponse(req, res, newAnnouncement, 201, messages.ANNOUNCEMENT_CREATED);
  } catch (error) {
    console.error('Error creating announcement:', error);
    return errorResponse(req, res, 500, messages.SERVER_ERROR);
  }
};

// Get all announcements for a group
module.exports.getGroupAnnouncements = async (req, res) => {
  try {
    const { group_id } = req.params;

    if (!group_id) {
      return errorResponse(req, res, 400, messages.GROUP_ID_REQUIRED);
    }

    const announcements = await announcementDAO.getAnnouncementsByGroup(group_id);
    return successResponse(req, res, announcements, 200, messages.ANNOUNCEMENTS_FETCHED_SUCCESSFULLY);
  } catch (error) {
    console.error('Error fetching announcements:', error);
    return errorResponse(req, res, 500, messages.SERVER_ERROR);
  }
};

// Get a single announcement by ID
module.exports.getAnnouncementById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return errorResponse(req, res, 400, messages.ID_REQUIRED);
    }

    const announcement = await announcementDAO.getAnnouncementById(id);

    if (!announcement) {
      return errorResponse(req, res, 404, messages.ANNOUNCEMENT_NOT_FOUND);
    }

    return successResponse(req, res, announcement, 200, messages.ANNOUNCEMENT_FETCHED);
  } catch (error) {
    console.error('Error fetching announcement:', error);
    return errorResponse(req, res, 500, messages.SERVER_ERROR);
  }
};

// Delete announcement
module.exports.deleteAnnouncement = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return errorResponse(req, res, 400, messages.ID_REQUIRED);
    }

    await announcementDAO.deleteAnnouncement(id);
    return successResponse(req, res, null, 200, messages.ANNOUNCEMENT_DELETED);
  } catch (error) {
    console.error('Error deleting announcement:', error);
    return errorResponse(req, res, 500, messages.SERVER_ERROR);
  }
};
