import User from "../models/user.model.js";
import generateToken from "../utils/generateToken.js";

// REGISTER USER
export const registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists)
      return res.status(400).json({ message: "User already exists" });

    const user = await User.create({ name, email, password, role });

    // Set JWT in cookie
    res
      .cookie("jwt", generateToken(user._id, user.role), {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "None" : "Lax",
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      })
      .status(201)
      .json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id, user.role), // optional in response body
      });
  } catch (error) {
    console.log(`Error in registerUser: ${error}`);
    res.status(500).json({ message: "Internal server error" });
  }
};

// LOGIN USER
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // Set JWT in cookie
    res
      .cookie("jwt", generateToken(user._id, user.role), {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "None" : "Lax",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      })
      .status(200)
      .json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id, user.role),
      });
  } catch (error) {
    console.log(`Error in loginUser: ${error}`);
    res.status(500).json({ message: "Internal server error" });
  }
};

// LOGOUT USER
export const logoutUser = async (req, res) => {
  try {
    res
      .cookie("jwt", "", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "None" : "Lax",
        maxAge: 0,
      })
      .status(200)
      .json({ message: "Logged out successfully" });
  } catch (error) {
    console.log(`Error in logoutUser: ${error}`);
    res.status(500).json({ message: "Internal server error" });
  }
};

// GET CURRENT USER
export const getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    });
  } catch (error) {
    console.log(`Error in getCurrentUser: ${error}`);
    res.status(500).json({ message: "Internal server error" });
  }
};
