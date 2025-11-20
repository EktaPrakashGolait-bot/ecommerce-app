

import jwt from "jsonwebtoken";

const adminAuth = (req, res, next) => {
  try {
    let authHeader = req.headers.authorization;

    // ✅ Fallback support for `token` header (if frontend sends `token:`)
    if (!authHeader && req.headers.token) {
      authHeader = `Bearer ${req.headers.token}`;
    }

    console.log("🔹 Auth Header:", authHeader);

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res
        .status(401)
        .json({ success: false, message: "Not Authorized, Login Again" });
    }

    // ✅ Extract token properly from Bearer
    const tokenString = authHeader.split(" ")[1];
    console.log("🔹 Extracted Token:", tokenString);

    // ✅ Verify the token
    const decoded = jwt.verify(tokenString, process.env.JWT_SECRET);
    req.user = decoded;

    console.log("✅ Admin verified:", decoded);

    next();
  } catch (error) {
    console.error("❌ AdminAuth Error:", error.message);
    return res
      .status(401)
      .json({ success: false, message: "Not Authorized, Login Again" });
  }
};

export default adminAuth


// import jwt from "jsonwebtoken";

// const adminAuth = (req, res, next) => {
//   try {
//     // Directly get token from headers (as your Postman was sending)
//     const token = req.headers.token;

//     if (!token) {
//       return res.json({ success: false, message: "Not Authorized, Login Again" });
//     }

//     // Verify JWT token
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);

//     // Check if email matches admin
//     if (decoded.email !== process.env.ADMIN_EMAIL) {
//       return res.json({ success: false, message: "Not Authorized, Login Again" });
//     }

//     // All good, proceed to next middleware/controller
//     next();
//   } catch (error) {
//     console.error("AdminAuth Error:", error.message);
//     return res.json({ success: false, message: "Not Authorized, Login Again" });
//   }
// };

// export default adminAuth;
