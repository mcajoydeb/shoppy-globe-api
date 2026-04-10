require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/Product");

const products = [
  {
    name: "Laptop",
    price: 1000,
    description: "High performance laptop",
    stock: 10,
  },
  {
    name: "Phone",
    price: 500,
    description: "Smartphone with great camera",
    stock: 20,
  },
  {
    name: "Headphones",
    price: 150,
    description: "Noise cancelling headphones",
    stock: 15,
  },
];

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB Connected");

    await Product.deleteMany(); // clear old data
    await Product.insertMany(products);

    console.log("Data Inserted ✅");
    process.exit();
  })
  .catch(err => console.log(err));