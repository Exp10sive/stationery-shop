module.exports = app => {
  const controller = require("../controllers/order.controller.js");
  var router = require("express").Router();

  router.post("/", controller.create);
  router.get("/", controller.findAll);
  router.get("/:id", controller.findOne);
  router.put("/:id", controller.update);
  router.delete("/:id", controller.delete);
  router.delete("/", controller.deleteAll);

  router.get("/by-customer/:customerId", controller.getOrdersByCustomer);
  router.get("/by-status/:status", controller.getOrdersByStatus);

  app.use("/api/orders", router);
  console.log("router for /api/orders initialized");
};