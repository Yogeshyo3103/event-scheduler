import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export const authenticate = (req, res, next) => {
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ message: "No token provided" });

  const parts = header.split(" ");
  if (parts.length !== 2)
    return res.status(401).json({ message: "Token error" });

  const scheme = parts[0];
  const token = parts[1];
  if (!/^Bearer$/i.test(scheme))
    return res.status(401).json({ message: "Malformed token" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // put user info on req.user
    req.user = { id: decoded.userId, email: decoded.email };
    next();
  } catch (err) {
    console.error("JWT verify error", err);
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};
