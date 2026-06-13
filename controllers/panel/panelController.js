const Member = require('../../models/account/member');
const fs = require('fs');

const showDashboard = (req, res) => {
  const { fullName, handle, avatar } = req.user;
  res.render('panel/dashboard', { member: { fullName, handle, avatar } });
};

const showProfile = (req, res) => {
  const { fullName, handle, email, avatar, phone, role, location, bio } = req.user;
  res.render('panel/profile', {
    member: { fullName, handle, email, avatar, phone, role, location, bio }
  });
};

const uploadAvatar = async (req, res) => {
  try {
    const memberId = req.user.id;
    const { avatar: existingPath } = await Member.findById(memberId).select('avatar -_id');

    if (existingPath) {
      fs.unlink(`.${existingPath}`, err => {
        if (err) console.log(err);
      });
    }

    const filePath = '/media/' + req.file.filename;
    await Member.findByIdAndUpdate(memberId, { avatar: filePath });
    res.redirect('/panel/profile');
  } catch (err) {
    console.log('Upload error: ' + err);
  }
};

const updateProfile = async (req, res) => {
  try {
    const memberId = req.user.id;
    await Member.findByIdAndUpdate(memberId, { ...req.body });
    res.redirect('/panel/profile');
  } catch (err) {
    console.log('Update error: ' + err);
  }
};

module.exports = { showDashboard, showProfile, uploadAvatar, updateProfile };
