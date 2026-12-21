module.exports = app => {
  const controller = require("../controllers/warehouse.controller.js");
  var router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     Warehouse:
   *       type: object
   *       properties:
   *         id:
   *           type: integer
   *           example: 1
   *         name:
   *           type: string
   *           example: "Основной склад"
   *         address:
   *           type: string
   *           example: "ул. Складская, д. 1"
   */

  /**
   * @swagger
   * /api/warehouses:
   *   post:
   *     summary: Create a new Warehouse
   *     tags: [Warehouses]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Warehouse'
   *     responses:
   *       201:
   *         description: Warehouse created
   */
  router.post("/", controller.create);

  /**
   * @swagger
   * /api/warehouses:
   *   get:
   *     summary: Retrieve all Warehouses
   *     tags: [Warehouses]
   *     responses:
   *       200:
   *         description: List of Warehouses
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Warehouse'
   */
  router.get("/", controller.findAll);

  /**
   * @swagger
   * /api/warehouses/{id}:
   *   get:
   *     summary: Retrieve a single Warehouse by ID
   *     tags: [Warehouses]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Warehouse ID
   *     responses:
   *       200:
   *         description: Warehouse details
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Warehouse'
   */
  router.get("/:id", controller.findOne);

  /**
   * @swagger
   * /api/warehouses/{id}:
   *   put:
   *     summary: Update Warehouse by ID
   *     tags: [Warehouses]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Warehouse ID
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Warehouse'
   *     responses:
   *       200:
   *         description: Warehouse updated
   */
  router.put("/:id", controller.update);

  /**
   * @swagger
   * /api/warehouses/{id}:
   *   delete:
   *     summary: Delete Warehouse by ID
   *     tags: [Warehouses]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Warehouse ID
   *     responses:
   *       200:
   *         description: Warehouse deleted
   */
  router.delete("/:id", controller.delete);

  /**
   * @swagger
   * /api/warehouses:
   *   delete:
   *     summary: Delete all Warehouses
   *     tags: [Warehouses]
   *     responses:
   *       200:
   *         description: All Warehouses deleted
   */
  router.delete("/", controller.deleteAll);

  app.use("/api/warehouses", router);
  console.log("router for /api/warehouses initialized");
};
