import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
    
    },
    description: {
      type: String,
     
    },
    price: {
      type: Number,
     
      min: [0, "Price cannot be negative"]
    },
    quantity: {
      type: Number,
      
      min: [0, "Quantity cannot be negative"]
    },
    rating: {
      type: Number,
      default: 0,
     
      max: [5, "Rating cannot be greater than 5"]
    },
    manufacture_year: {
      type: Number,
      
    }
  },
  {
    timestamps: true
  }
);

const Product = mongoose.model("Product", productSchema);

export default Product;