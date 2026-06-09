const path = require("path");
const fs = require("fs");
const Product = require("../Models/Product.mode");
const filePath = path.join(__dirname, "../Data/products.json");

const createProduct = async (req, res) => {
  try {
    const { name, price, description, category } = req?.body;
    if (!name || !price || !description) {
      res
        .status(400)
        .json({ success: false, message: "Missing required details" });
      return;
    }
    const newProduct = new Product({ name, price, description, category });
    await newProduct.save();
    res
      .status(201)
      .json({ success: true, message: "Product created successfully" });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const getProducts = async (req, res) => {
  try {
    let data = await Product.find();

    if(data.length === 0) {
      data = [];
    }

    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const updateProduct = async (req, res) => {
  try {
    let id = req.params?.id;
    let { name, price, description, category } = req.body;
    if (!name && !price && !description && !category) {
      res
        .status(400)
        .json({ success: false, message: "Missing required details" });
      return;
    }
    let data = await Product.updateOne(
      { _id: id },
      { name, price, description, category },
    );
    res.status(200).json({
      success: true,
      message: "Product updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const deleteProduct = async (req, res) => {
  try {
    let id = req.params?.id;
    await Product.deleteOne({ _id: id });
    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  createProduct,
  getProducts,
  updateProduct,
  deleteProduct,
};
