module.exports = app => {
  const controller = require("../controllers/supply-item.controller.js");
  var router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     SupplyItem:
   *       type: object
   *       properties:
   *         id:
   *           type: integer
   *           example: 1
   *         quantity:
   *           type: integer
   *           example: 100
   *         purchasePrice:
   *           type: number
   *           example: 35.5
   *         supplyId:
   *           type: integer
   *           example: 1
   *         goodsId:
   *           type: integer
   *           example: 1
   */

  /**
   * @swagger
   * /api/supplyitems:
   *   post:
   *     summary: Create a new SupplyItem
   *     tags: [SupplyItems]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/SupplyItem'
   *     responses:
   *       201:
   *         description: SupplyItem created
   */
  router.post("/", controller.create);

  /**
   * @swagger
   * /api/supplyitems:
   *   get:
   *     summary: Retrieve all SupplyItems
   *     tags: [SupplyItems]
   *     responses:
   *       200:
   *         description: List of SupplyItems
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/SupplyItem'
   */
  router.get("/", controller.findAll);

  /**
   * @swagger
   * /api/supplyitems/{id}:
   *   get:
   *     summary: Retrieve a single SupplyItem by ID
   *     tags: [SupplyItems]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: SupplyItem ID
   *     responses:
   *       200:
   *         description: SupplyItem details
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/SupplyItem'
   */
  router.get("/:id", controller.findOne);

  /**
   * @swagger
   * /api/supplyitems/{id}:
   *   put:
   *     summary: Update SupplyItem by ID
   *     tags: [SupplyItems]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: SupplyItem ID
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/SupplyItem'
   *     responses:
   *       200:
   *         description: SupplyItem updated
   */
  router.put("/:id", controller.update);

  /**
   * @swagger
   * /api/supplyitems/{id}:
   *   delete:
   *     summary: Delete SupplyItem by ID
   *     tags: [SupplyItems]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: SupplyItem ID
   *     responses:
   *       200:
   *         description: SupplyItem deleted
   */
  router.delete("/:id", controller.delete);

  /**
   * @swagger
   * /api/supplyitems:
   *   delete:
   *     summary: Delete all SupplyItems
   *     tags: [SupplyItems]
   *     responses:
   *       200:
   *         description: All SupplyItems deleted
   */
  router.delete("/", controller.deleteAll);

  app.use("/api/supplyitems", router);
  console.log("router for /api/supplyitems initialized");
};
