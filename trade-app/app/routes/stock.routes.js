module.exports = app => {
  const controller = require("../controllers/stock.controller.js");
  var router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     Stock:
   *       type: object
   *       properties:
   *         id:
   *           type: integer
   *           example: 1
   *         quantity:
   *           type: integer
   *           example: 100
   *         reserved:
   *           type: integer
   *           example: 0
   *         goodsId:
   *           type: integer
   *           example: 1
   *         warehouseId:
   *           type: integer
   *           example: 1
   */

  /**
   * @swagger
   * /api/stocks:
   *   post:
   *     summary: Create a new Stock
   *     tags: [Stocks]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Stock'
   *     responses:
   *       201:
   *         description: Stock created
   */
  router.post("/", controller.create);

  /**
   * @swagger
   * /api/stocks:
   *   get:
   *     summary: Retrieve all Stocks
   *     tags: [Stocks]
   *     responses:
   *       200:
   *         description: List of Stocks
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Stock'
   */
  router.get("/", controller.findAll);

  /**
   * @swagger
   * /api/stocks/by-warehouse/{warehouseId}:
   *   get:
   *     summary: Get stock items by warehouse ID
   *     tags: [Stocks]
   *     parameters:
   *       - in: path
   *         name: warehouseId
   *         required: true
   *         schema:
   *           type: integer
   *         description: Warehouse ID
   *     responses:
   *       200:
   *         description: Successful response
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Stock'
   */
  router.get("/by-warehouse/:warehouseId", controller.getStocksByWarehouse);

  /**
   * @swagger
   * /api/stocks/{id}:
   *   get:
   *     summary: Retrieve a single Stock by ID
   *     tags: [Stocks]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Stock ID
   *     responses:
   *       200:
   *         description: Stock details
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Stock'
   */
  router.get("/:id", controller.findOne);

  /**
   * @swagger
   * /api/stocks/{id}:
   *   put:
   *     summary: Update Stock by ID
   *     tags: [Stocks]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Stock ID
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Stock'
   *     responses:
   *       200:
   *         description: Stock updated
   */
  router.put("/:id", controller.update);

  /**
   * @swagger
   * /api/stocks/{id}:
   *   delete:
   *     summary: Delete Stock by ID
   *     tags: [Stocks]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Stock ID
   *     responses:
   *       200:
   *         description: Stock deleted
   */
  router.delete("/:id", controller.delete);

  /**
   * @swagger
   * /api/stocks:
   *   delete:
   *     summary: Delete all Stocks
   *     tags: [Stocks]
   *     responses:
   *       200:
   *         description: All Stocks deleted
   */
  router.delete("/", controller.deleteAll);

  app.use("/api/stocks", router);
  console.log("router for /api/stocks initialized");
};
