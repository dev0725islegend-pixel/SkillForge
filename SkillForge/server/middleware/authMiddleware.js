import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
  const authorization = req.headers.authorization || "";

  if (!authorization.startsWith("Bearer ")) {
    res.status(401);
    next(new Error("Authentication token is missing"));
    return;
  }

  try {
    const token = authorization.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);

    if (!user) {
      res.status(401);
      next(new Error("User not found"));
      return;
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401);
    next(new Error("Authentication failed"));
  }
};
