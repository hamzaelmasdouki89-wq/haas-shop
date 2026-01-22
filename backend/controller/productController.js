const Product = require("../model/productModel");

// PUBLIC USER && ADMIN FUNCTIONALITY
// GET REQUEST
const getProducts = async (req, res) => {
  try {
    //Pagination start
    const limit = 8;
    const page = Number(req.query.page) || 1;
    const skip = (page - 1) * limit;
    //Pagination end

    //Keyword start
    const keyword = req.query.keyword
      ? { name: { $regex: req.query.keyword, $options: "i" } }
      : {};
    //Keyword end

    // Sorting start
    const sortBy = req.query.sortBy || "name";
    const sortOrder = req.query.sortOrder ? -1 : 1;
    const sort = { [sortBy]: sortOrder };
    // Sorting end

    const count = await Product.countDocuments({ ...keyword });
    const products = await Product.find({ ...keyword })
      .limit(limit)
      .skip(skip)
      .sort(sort);

    res
      .status(200)
      .json({ products, page, pages: Math.ceil(count / limit), sort });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUBLIC USER && ADMIN FUNCTIONALITY
// GET REQUEST
// BY ID
const getProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    res.status(200).json(product);
  } catch (err) {
    console.log(err);
    res.status(404).json("Invalid User ID!");
  }
};

// PRIVATE ADMIN FUNCTIONALITY
// POST REQUEST

const createProduct = async (req, res) => {
  try {
    const product = await Product.create({ ...req.body, user: req.user._id });
    res.status(201).json(product);
  } catch (err) {
    console.log(err);
    res.status(404).json("Something Wrong!");
  }
};

// PRIVATE ADMIN FUNCTIONALITY
// PATCH REQUEST
// BY ID
const updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body);
    res.status(200).json(product);
  } catch (err) {
    console.log(err);
    res.status(404).json("Invalid Data!");
  }
};

// PRIVATE ADMIN FUNCTIONALITY
// DELETE REQUEST
// BY ID
const deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.status(200).json("Product Deleted Successfully!");
  } catch (err) {
    console.log(err);
    res.status(404).json("Invalid User ID!");
  }
};

const createProductReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const product = await Product.findById(req.params.id);
    if (product) {
      const alreadyReviewed = product.reviews.find(
        (review) => review.user.toString() === req.user._id.toString()
      );
      if (alreadyReviewed) {
        res.status(400);
        throw new Error("Product Already Reviewed");
      }
      const review = {
        firstName: req.user.firstName,
        lastName: req.user.lastName,
        rating: Number(rating),
        comment,
        user: req.user._id,
      };
      product.reviews.push(review);
      product.numReviews = product.reviews.length;
      product.rating =
        product.reviews.reduce((acc, review) => acc + review.rating, 0) /
        product.reviews.length;
      await product.save();
      res.status(201).json({ message: "review added" });
    } else {
      res.status(404).json("resource not found");
    }
  } catch (err) {
    res.status(500).json("something wrong");
  }
};

module.exports = {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  createProductReview,
};
