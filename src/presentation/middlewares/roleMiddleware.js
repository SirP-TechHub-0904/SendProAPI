const roleMiddleware = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !req.user.role) {
      const error = new Error("Unauthorized. User role not found.");
      error.statusCode = 401;
      return next(error);
    }

    const userRole = req.user.role.name;

    if (!allowedRoles.includes(userRole)) {
      const error = new Error("Forbidden. You do not have permission.");
      error.statusCode = 403;
      return next(error);
    }

    next();
  };
};

module.exports = roleMiddleware;