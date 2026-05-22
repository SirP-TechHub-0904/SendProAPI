const registerUser = require("../../../application/use-cases/auth/RegisterUser");
const loginUser = require("../../../application/use-cases/auth/LoginUser");
const {
  registerSchema,
  loginSchema,
} = require("../../validators/authValidator");
const { successResponse } = require("../../../shared/responses/apiResponse");

const register = async (req, res, next) => {
  try {
    const validatedData = registerSchema.parse(req.body);
    const result = await registerUser(validatedData);

    return successResponse(res, "Registration successful", result, 201);
  } catch (error) {
    next(error);
  }
};

// const login = async (req, res, next) => {
//   try {
//     const validatedData = loginSchema.parse(req.body);
//     const result = await loginUser(validatedData);

//     return successResponse(res, "Login successful", result);
//   } catch (error) {
//     next(error);
//   }
// };
const login = async (req, res, next) => {
  try {

    console.log("============= LOGIN DEBUG =============");
    console.log("Request Body:", req.body);

    const validatedData = loginSchema.parse(req.body);

    console.log("Validated Data:", validatedData);

    const result = await loginUser(validatedData);

    return successResponse(res, "Login successful", result);

  } catch (error) {

    console.log("LOGIN ERROR:", error);

    next(error);
  }
};


const me = async (req, res, next) => {
  try {
    return successResponse(res, "Current user fetched successfully", {
      id: req.user.id,
      fullName: req.user.fullName,
      email: req.user.email,
      phoneNumber: req.user.phoneNumber,
      role: req.user.role.name,
      riderApplicantId: req.user.riderApplicant?.id,
    });
  } catch (error) {
    next(error);
  }
};


const logout = async (req, res, next) => {
  try {
    return successResponse(res, "Logout successful");
  } catch (error) {
    next(error);
  }
};



module.exports = {
  register,
  login,
  me,
  logout,
};
