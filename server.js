const express = require("express");
const app = express();

const productRoutes = require("./routes/productRoutes");

app.use(express.json());

// Routes
app.use("/products", productRoutes);

// Default route
app.get("/", (req, res) => {
  res.send("ShoppyGlobe API Running");
});

// Server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});