const { User, Notification, Role, Department } = require('../models');

async function setCurrentUser(req, res, next) {
  res.locals.currentUser = null;
  res.locals.flash = req.flash();

  if (!req.session.userId) {
    return next();
  }

  try {
    const user = await User.findByPk(req.session.userId, {
      include: [
        { model: Role, attributes: ['id', 'name'] },
        { model: Department, attributes: ['id', 'name'] }
      ]
    });

    if (!user) {
      req.session.userId = null;
      return next();
    }

    res.locals.currentUser = user;
    res.locals.notifications = await Notification.findAll({
      where: { userId: user.id, isRead: false },
      order: [['createdAt', 'DESC']],
      limit: 10,
    });

    next();
  } catch (err) {
    next(err);
  }
}

function ensureAuthenticated(req, res, next) {
  if (req.session.userId) {
    return next();
  }
  req.flash('error', 'Please login to continue.');
  res.redirect('/auth/login');
}

function requireRole(roles) {
  return (req, res, next) => {
    const user = res.locals.currentUser;
    if (!user) {
      req.flash('error', 'Please login to continue.');
      return res.redirect('/auth/login');
    }
    if (!roles.includes(user.Role?.name)) {
      req.flash('error', 'You do not have permission to access that page.');
      return res.redirect('/dashboard');
    }
    next();
  };
}

module.exports = {
  setCurrentUser,
  ensureAuthenticated,
  requireRole,
};
