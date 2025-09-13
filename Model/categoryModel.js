const mongoose = require("mongoose");
const { applyTimestamps } = require("./productModel");

const categorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"],
    trim: true,
    unique: true,
    minlength: [5, "Name must be at least 5 characters"],
    maxlength: [50, "Name must be at most 50 characters"],
  },
});

// لعرض ال categories بداخلها products
categorySchema.virtual(
  "products",
  {
    ref: "Product",
    localField: "_id",
    foreignField: "category",
  },
  { timestamps: true }
);

categorySchema.set("toObject", { virtuals: true });
categorySchema.set("toJSON", { virtuals: true });

module.exports = mongoose.model("category", categorySchema);
