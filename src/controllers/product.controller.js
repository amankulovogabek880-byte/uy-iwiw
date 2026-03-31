import Product from "../models/product.model.js";

export const createProduct = async (req, res) => {
  const product = await Product.create(req.body);
  res.status(201).json({ success: true, data: product });
};

export const getAllProducts = async (req, res) => {
  const products = await Product.find();
  res.json({ success: true, data: products });
};

export const getOneProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ success: false });
  res.json({ success: true, data: product });
};

export const updateProduct = async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!product) return res.status(404).json({ success: false });
  res.json({ success: true, data: product });
};

export const deleteProduct = async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return res.status(404).json({ success: false });
  res.json({ success: true });
};

export const getAllProductss = async (req, res) => {
  try {
    let {
      page = 1,
      limit = 5,
      sortBy = "createdAt",
      order = "desc",
      minPrice,
      maxPrice,
      minRating,
      maxRating,
      minQuantity,
      maxQuantity,
      manufacture_year,
      search,
    } = req.query;

    page = Number(page);
    limit = Number(limit);

    const filter = {};

    // filtering: price
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    // filtering: rating
    if (minRating || maxRating) {
      filter.rating = {};
      if (minRating) filter.rating.$gte = Number(minRating);
      if (maxRating) filter.rating.$lte = Number(maxRating);
    }


    // searching: name + description
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    // sorting
    const sortOption = {};
    sortOption[sortBy] = order === "asc" ? 1 : -1;

    // pagination
    const skip = (page - 1) * limit;

    const total = await Product.countDocuments(filter);

    const products = await Product.find(filter)
      .sort(sortOption)
      .skip(skip)
      .limit(limit);

    res.status(200).json({
      success: true,
      message: "Products fetched successfully",
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalProducts: total,
      data: products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
