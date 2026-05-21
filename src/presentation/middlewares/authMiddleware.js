const prisma = require("../../infrastructure/database/prismaClient");
const { verifyToken } = require("../../shared/helpers/jwtHelper");

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new Error("Unauthorized. Token is required.");
    }

    const token = authHeader.split(" ")[1];

    const decoded = verifyToken(token);

    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      include: {
        role: true,
        riderApplicant: true,
      },
    });

    if (!user || !user.isActive) {
      throw new Error("Unauthorized. Invalid user.");
    }

    req.user = user;

    next();
  } catch (error) {
    error.statusCode = 401;
    next(error);
  }
};

module.exports = authMiddleware;