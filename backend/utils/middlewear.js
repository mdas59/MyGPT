import jwt from "jsonwebtoken";

const authMiddlewear = (req, res, next) => {
  // checking for headers
  const authHeader = req.headers.authorization || req.headers["authorization"];
  
  // checking for token
  const bearerToken =
    authHeader && authHeader.startsWith("Bearer ")
      ? authHeader.split(" ")[1]
      : null;

  const token = req.cookies.token || bearerToken;

  // verify log in
  if (!token) {
    return res.status(401).json({
      message: "Access Denied. Please log in.",
    });
  }

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);

    req.user = verified;

    next();
  } catch (err) {
    return res.status(401).json({
      message: "Invalid Token",
    });
  }
};

export default authMiddlewear;
