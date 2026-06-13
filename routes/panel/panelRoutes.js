const {
  showDashboard,
  showProfile,
  uploadAvatar,
  updateProfile
} = require('../../controllers/panel/panelController');

const requireSession = require('../../middleware/guard/sessionGuard');
const { uploader } = require('../../middleware/storage/uploader');

const panelRouter = require('express').Router();

panelRouter.get('/dashboard', requireSession(true), showDashboard);
panelRouter.get('/profile', requireSession(true), showProfile);
panelRouter.post('/profile/avatar', uploader.single('avatar'), uploadAvatar);
panelRouter.post('/profile/update', requireSession(true), updateProfile);

module.exports = { panelRouter };
