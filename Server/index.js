const express = require("express");
const connectDB = require("./Config/connectDB");
const cors = require("cors");
const productRoute = require("./Routes/Product.route");
const app = express();
const PORT = 4000;

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.send("Hello from the backend!");
});
app.use("/", productRoute);

app.listen(PORT, () => {
  connectDB();
  console.log(`Server: http://localhost:${PORT}`);
});
