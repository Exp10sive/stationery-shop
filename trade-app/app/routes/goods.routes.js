module.exports = app => {
  const controller = require("../controllers/goods.controller.js");
  var router = require("express").Router();

  router.post("/", controller.create);
  router.get("/", controller.findAll);
  router.get("/:id", controller.findOne);
  router.put("/:id", controller.update);
  router.delete("/:id", controller.delete);
  router.delete("/", controller.deleteAll);
  router.get("/:id/goodsgroupname", controller.getGoodsGroupName);
  router.get("/:id/goodsgroup", controller.getGoodsGroup);
  router.get("/by-group/:groupId", controller.getGoodsByGroup);
  router.get("/by-producer/:producer", controller.getGoodsByProducer);

  app.use("/api/goods", router);
  console.log("router for /api/goods initialized");
};