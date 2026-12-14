module.exports = app => {
  const productGroup = require("../controllers/product-group.controller.js");
  var router = require("express").Router();

  // Создание новой группы товаров
  router.post("/", productGroup.create);

  // Получение всех групп товаров
  router.get("/", productGroup.findAll);

  // Получение одной группы товаров по id
  router.get("/:id", productGroup.findOne);

  // Обновление группы товаров по id
  router.put("/:id", productGroup.update);

  // Удаление группы товаров по id
  router.delete("/:id", productGroup.delete);

  // Удаление всех групп товаров
  router.delete("/", productGroup.deleteAll);

  app.use("/api/productgroups", router);
  console.log("router for /api/productgroups initialized");
};