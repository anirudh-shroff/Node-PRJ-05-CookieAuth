const bcrypt = require('bcrypt');
const crypto = require('crypto');
const Member = require('../../models/account/member');

const showRegister = (req, res) => {
  res.render('account/register');
};

const showLogin = (req, res) => {
  res.render('account/login');
};

const showUpdatePassword = (req, res) => {
  const member = req.user;
  res.render('account/updatePassword', { member });
};

const register = async (req, res) => {
  try {
    const { handle, email, password } = req.body;
    const existing = await Member.findOne({ $or: [{ handle }, { email }] });
    if (existing) {
      console.log('Error: Account already exists');
      return res.render('account/register');
    }
    const hashed = await bcrypt.hash(password, 12);
    await Member.create({ ...req.body, password: hashed });
    res.redirect('/account/login');
  } catch (err) {
    console.log(err);
    res.render('account/register');
  }
};

const login = async (req, res) => {
  try {
    const { handle, password } = req.body;
    const member = await Member.findOne({ handle });
    if (!member) return res.redirect('/account/login');

    const passwordMatch = await bcrypt.compare(password, member.password);
    if (!passwordMatch) return res.redirect('/account/login');

    res.cookie('sid', member.id, {
      signed: true,
      httpOnly: true,
      sameSite: 'lax',
      maxAge: 30 * 24 * 60 * 60 * 1000 // 30 days
    });
    res.redirect('/panel/dashboard');
  } catch (err) {
    console.log(err);
    res.redirect('/account/login');
  }
};

const logout = (req, res) => {
  res.clearCookie('sid');
  res.redirect('/account/login');
};

const updatePassword = async (req, res) => {
  try {
    const memberId = req.user.id;
    const { password: currentHash } = await Member.findById(memberId).select('password -_id');
    const { password, passwordNew, passwordConfirm } = req.body;
    if (!password) return res.redirect('/account/updatePassword');
    if (passwordNew !== passwordConfirm) return res.redirect('/account/updatePassword');
    const isValid = await bcrypt.compare(password, currentHash);
    if (!isValid) return res.redirect('/account/updatePassword');
    const newHash = await bcrypt.hash(passwordNew, 12);
    await Member.findByIdAndUpdate(memberId, { password: newHash });
    console.log('Password updated successfully');
    res.clearCookie('sid');
    res.redirect('/account/login');
  } catch (err) {
    console.log(`Error: ${err}`);
    res.redirect('/account/updatePassword');
  }
};

const showForgotPassword = (req, res) => {
  res.render('account/forgotPassword');
};

const forgotPassword = async (req, res) => {
  try {
    const { handle } = req.body;
    const member = await Member.findOne({ handle }).select('email');
    if (!member) {
      return res.render('account/forgotPassword', { error: 'Not found' });
    }
    const pin = crypto.randomInt(100000, 1000000); // 6-digit number
    await Member.findByIdAndUpdate(member.id, { otp: pin });
    // 🔑 Show PIN in console (no email service configured)
    console.log(`\n🔑 PASSWORD RESET PIN: ${pin}\n`);
    return res.render('account/verifyPin', { member });
  } catch (err) {
    console.error(err);
    return res.status(500).render('account/forgotPassword', {
      error: 'Error occurred'
    });
  }
};

const verifyPin = async (req, res) => {
  const { memberId, otp } = req.body;
  const member = await Member.findById(memberId).select('otp email');
  const pinValid = member.otp === Number(otp);
  if (!pinValid) return res.render('account/verifyPin', { member });
  return res.render('account/setPassword', { memberId });
};

const setPassword = async (req, res) => {
  const { memberId, password, passwordConfirm } = req.body;
  if (password !== passwordConfirm) return res.render('account/verifyPin', { ...req.body });
  const hashed = await bcrypt.hash(password, 12);
  await Member.findByIdAndUpdate(memberId, { password: hashed, otp: null });
  return res.redirect('/account/login');
};

module.exports = {
  showRegister,
  showLogin,
  showUpdatePassword,
  showForgotPassword,
  register,
  login,
  logout,
  updatePassword,
  forgotPassword,
  verifyPin,
  setPassword
};