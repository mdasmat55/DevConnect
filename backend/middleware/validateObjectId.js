import mongoose from "mongoose";

export const validateObjectId = (req, res, next) => {
  const objectIdParams = Object.entries(req.params).filter(([key]) =>
    key.toLowerCase().endsWith("id")
  );

  for (const [key, value] of objectIdParams) {
    if (!mongoose.Types.ObjectId.isValid(value)) {
      return res.status(400).json({
        success: false,
        message: `Invalid ${key}`
      });
    }
  }

  next();
};
