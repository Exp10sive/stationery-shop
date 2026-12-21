module.exports = app => {
  const controller = require("../controllers/supply.controller.js");
  var router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     Supply:
   *       type: object
   *       properties:
   *         id:
   *           type: integer
   *           example: 1
   *         supplyNumber:
   *           type: string
   *           example: "SUP-001"
   *         status:
   *           type: string
   *           example: "received"
   *         totalAmount:
   *           type: number
   *           example: 5000
   *         supplierId:
   *           type: integer
   *           example: 1
   *         warehouseId:
   *           type: integer
   *           example: 1
   *         employeeId:
   *           type: integer
   *           example: 1
   */

  /**
   * @swagger
   * /api/supplies:
   *   post:
   *     summary: Create a new Supply
   *     tags: [Supplies]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Supply'
   *     responses:
   *       201:
   *         description: Supply created
   */
  router.post("/", controller.create);

  /**
   * @swagger
   * /api/supplies:
   *   get:
   *     summary: Retrieve all Supplies
   *     tags: [Supplies]
   *     responses:
   *       200:
   *         description: List of Supplies
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Supply'
   */
  router.get("/", controller.findAll);

  /**
   * @swagger
   * /api/supplies/{id}:
   *   get:
   *     summary: Retrieve a single Supply by ID
   *     tags: [Supplies]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Supply ID
   *     responses:
   *       200:
   *         description: Supply details
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Supply'
   */
  router.get("/:id", controller.findOne);

  /**
   * @swagger
   * /api/supplies/{id}:
   *   put:
   *     summary: Update Supply by ID
   *     tags: [Supplies]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Supply ID
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Supply'
   *     responses:
   *       200:
   *         description: Supply updated
   */
  router.put("/:id", controller.update);

  /**
   * @swagger
   * /api/supplies/{id}:
   *   delete:
   *     summary: Delete Supply by ID
   *     tags: [Supplies]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Supply ID
   *     responses:
   *       200:
   *         description: Supply deleted
   */
  router.delete("/:id", controller.delete);

  /**
   * @swagger
   * /api/supplies:
   *   delete:
   *     summary: Delete all Supplies
   *     tags: [Supplies]
   *     responses:
   *       200:
   *         description: All Supplies deleted
   */
  router.delete("/", controller.deleteAll);

  app.use("/api/supplies", router);
  console.log("router for /api/supplies initialized");
};
