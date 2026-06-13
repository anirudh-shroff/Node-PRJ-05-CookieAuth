const Member = require('../../models/account/member');

const requireSession = (mustBeLoggedIn = true) => {
  return async (req, res, next) => {
    const memberId = req.signedCookies?.sid;
    let member = null;

    if (memberId) {
      try {
        member = await Member.findById(memberId);
      } catch (err) {
        member = null;
      }
    }

    req.user = member;
    req.isAuthenticated = () => !!member;

    if (mustBeLoggedIn && !member) return res.redirect('/account/login');
    if (!mustBeLoggedIn && member) return res.redirect('/panel/dashboard');
    next();
  };
};

module.exports = requireSession;