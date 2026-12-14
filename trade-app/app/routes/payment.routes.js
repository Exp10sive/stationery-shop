module.exports = app => {
  const controller = require("../controllers/payment.controller.js");
  var router = require("express").Router();

  router.post("/", controller.create);
  router.get("/", controller.findAll);
  router.get("/:id", controller.findOne);
  router.put("/:id", controller.update);
  router.delete("/:id", controller.delete);
  router.delete("/", controller.deleteAll);

  router.get("/by-order/:orderId", controller.getPaymentsByOrder);

  app.use("/api/payments", router);
  console.log("router for /api/payments initialized");
};