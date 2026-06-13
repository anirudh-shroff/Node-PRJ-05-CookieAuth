const {
  showRegister,
  showLogin,
  logout,
  register,
  login,
  showUpdatePassword,
  updatePassword,
  showForgotPassword,
  forgotPassword,
  verifyPin,
  setPassword
} = require('../../controllers/account/accountController');
const requireSession = require('../../middleware/guard/sessionGuard');

const accountRouter = require('express').Router();

accountRouter.get('/register', requireSession(false), showRegister);
accountRouter.post('/register', register);
accountRouter.get('/login', requireSession(false), showLogin);
accountRouter.post('/login', login);
accountRouter.get('/logout', logout);
accountRouter.get('/updatePassword', requireSession(true), showUpdatePassword);
accountRouter.post('/updatePassword', requireSession(true), updatePassword);
accountRouter.get('/forgotPassword', showForgotPassword);
accountRouter.post('/forgotPassword', forgotPassword);
accountRouter.post('/verifyPin', verifyPin);
accountRouter.post('/setPassword', setPassword);

module.exports = { accountRouter };