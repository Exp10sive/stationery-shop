require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

const corsOptions = {
  origin: "http://localhost:8081"
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const db = require("./app/models");
db.sequelize.sync()
  .then(() => {
    console.log("Synced db.");
  })
  .catch((err) => {
    console.log("Failed to sync db: " + err.message);
  });

app.get("/", (req, res) => {
  res.json({ message: "Welcome to stationery-shop application." });
});

const PORT = process.env.NODE_DOCKER_PORT || 8080;
require("./app/routes/product-group.routes")(app);
require("./app/routes/goods.routes")(app);
require("./app/routes/warehouse.routes")(app);
require("./app/routes/customer.routes")(app);
require("./app/routes/order.routes")(app);
require("./app/routes/order-item.routes")(app);
require("./app/routes/employee.routes")(app);
require("./app/routes/supplier.routes")(app);
require("./app/routes/supply.routes")(app);
require("./app/routes/supply-item.routes")(app);
require("./app/routes/stock.routes")(app);
require("./app/routes/pricelist.routes")(app);
require("./app/routes/payment.routes")(app);
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
});