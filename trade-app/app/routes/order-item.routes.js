module.exports = app => {
  const controller = require("../controllers/order-item.controller.js");
  var router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     OrderItem:
   *       type: object
   *       properties:
   *         id:
   *           type: integer
   *           example: 1
   *         quantity:
   *           type: integer
   *           example: 3
   *         price:
   *           type: number
   *           example: 50
   *         orderId:
   *           type: integer
   *           example: 1
   *         goodsId:
   *           type: integer
   *           example: 1
   */

  /**
   * @swagger
   * /api/orderitems:
   *   post:
   *     summary: Create a new OrderItem
   *     tags: [OrderItems]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/OrderItem'
   *     responses:
   *       201:
   *         description: OrderItem created
   */
  router.post("/", controller.create);

  /**
   * @swagger
   * /api/orderitems:
   *   get:
   *     summary: Retrieve all OrderItems
   *     tags: [OrderItems]
   *     responses:
   *       200:
   *         description: List of OrderItems
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/OrderItem'
   */
  router.get("/", controller.findAll);

  /**
   * @swagger
   * /api/orderitems/{id}:
   *   get:
   *     summary: Retrieve a single OrderItem by ID
   *     tags: [OrderItems]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: OrderItem ID
   *     responses:
   *       200:
   *         description: OrderItem details
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/OrderItem'
   */
  router.get("/:id", controller.findOne);

  /**
   * @swagger
   * /api/orderitems/{id}:
   *   put:
   *     summary: Update OrderItem by ID
   *     tags: [OrderItems]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: OrderItem ID
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/OrderItem'
   *     responses:
   *       200:
   *         description: OrderItem updated
   */
  router.put("/:id", controller.update);

  /**
   * @swagger
   * /api/orderitems/{id}:
   *   delete:
   *     summary: Delete OrderItem by ID
   *     tags: [OrderItems]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: OrderItem ID
   *     responses:
   *       200:
   *         description: OrderItem deleted
   */
  router.delete("/:id", controller.delete);

  /**
   * @swagger
   * /api/orderitems:
   *   delete:
   *     summary: Delete all OrderItems
   *     tags: [OrderItems]
   *     responses:
   *       200:
   *         description: All OrderItems deleted
   */
  router.delete("/", controller.deleteAll);

  app.use("/api/orderitems", router);
  console.log("router for /api/orderitems initialized");
};
