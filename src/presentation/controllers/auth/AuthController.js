const registerUser = require("../../../application/use-cases/auth/RegisterUser");
const loginUser = require("../../../application/use-cases/auth/LoginUser");
const forgotPasswordUseCase = require("../../../application/use-cases/auth/ForgotPassword");
const resetPasswordUseCase = require("../../../application/use-cases/auth/ResetPassword");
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

const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    if (!email) {
      throw new Error("Email is required");
    }
    const result = await forgotPasswordUseCase({ email });
    return successResponse(res, result.message);
  } catch (error) {
    next(error);
  }
};

const resetPassword = async (req, res, next) => {
  try {
    const { email, otpCode, newPassword } = req.body;
    if (!email || !otpCode || !newPassword) {
      throw new Error("Email, OTP code, and new password are required");
    }
    if (newPassword.length < 8) {
      throw new Error("Password must be at least 8 characters");
    }
    const result = await resetPasswordUseCase({ email, otpCode, newPassword });
    return successResponse(res, result.message);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
  me,
  logout,
  forgotPassword,
  resetPassword,
};
