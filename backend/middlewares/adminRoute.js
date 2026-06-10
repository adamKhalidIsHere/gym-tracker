export const adminRoute = async (req, res, next) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(401).json({ message: "Unauthorized - Admin route" });
    }
    next();
  } catch (error) {
    console.log("Error in adminRoute middleware : ", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};
