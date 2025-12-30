const authRole = (...allowedRoles) => {
  return (req, res, next) => {
    if (allowedRoles.includes(req.user.role)) {
      next();
    } else {
      return res.json({ message: "Access Denied" });
    }
  };
};

module.exports = authRole;
