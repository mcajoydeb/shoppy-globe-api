const express = require("express");
const app = express();

const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");

app.use(express.json());
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);

// Default route
app.get("/", (req, res) => {
  res.send("ShoppyGlobe API Running");
});

// Server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});