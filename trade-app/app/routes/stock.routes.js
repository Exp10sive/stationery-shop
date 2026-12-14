module.exports = app => {
  const controller = require("../controllers/stock.controller.js");
  var router = require("express").Router();

  router.post("/", controller.create);
  router.get("/", controller.findAll);
  router.get("/:id", controller.findOne);
  router.put("/:id", controller.update);
  router.delete("/:id", controller.delete);
  router.delete("/", controller.deleteAll);

  router.get("/by-warehouse/:warehouseId", controller.getStocksByWarehouse);

  app.use("/api/stocks", router);
  console.log("router for /api/stocks initialized");
};