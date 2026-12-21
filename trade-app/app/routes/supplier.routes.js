module.exports = app => {
  const controller = require("../controllers/supplier.controller.js");
  var router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     Supplier:
   *       type: object
   *       properties:
   *         id:
   *           type: integer
   *           example: 1
   *         name:
   *           type: string
   *           example: "ООО КанцОпт"
   *         inn:
   *           type: string
   *           example: "7701234567"
   *         phone:
   *           type: string
   *           example: "+74951112233"
   *         email:
   *           type: string
   *           example: "info@kanzopt.ru"
   */

  /**
   * @swagger
   * /api/suppliers:
   *   post:
   *     summary: Create a new Supplier
   *     tags: [Suppliers]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Supplier'
   *     responses:
   *       201:
   *         description: Supplier created
   */
  router.post("/", controller.create);

  /**
   * @swagger
   * /api/suppliers:
   *   get:
   *     summary: Retrieve all Suppliers
   *     tags: [Suppliers]
   *     responses:
   *       200:
   *         description: List of Suppliers
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Supplier'
   */
  router.get("/", controller.findAll);

  /**
   * @swagger
   * /api/suppliers/{id}:
   *   get:
   *     summary: Retrieve a single Supplier by ID
   *     tags: [Suppliers]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Supplier ID
   *     responses:
   *       200:
   *         description: Supplier details
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Supplier'
   */
  router.get("/:id", controller.findOne);

  /**
   * @swagger
   * /api/suppliers/{id}:
   *   put:
   *     summary: Update Supplier by ID
   *     tags: [Suppliers]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Supplier ID
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Supplier'
   *     responses:
   *       200:
   *         description: Supplier updated
   */
  router.put("/:id", controller.update);

  /**
   * @swagger
   * /api/suppliers/{id}:
   *   delete:
   *     summary: Delete Supplier by ID
   *     tags: [Suppliers]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Supplier ID
   *     responses:
   *       200:
   *         description: Supplier deleted
   */
  router.delete("/:id", controller.delete);

  /**
   * @swagger
   * /api/suppliers:
   *   delete:
   *     summary: Delete all Suppliers
   *     tags: [Suppliers]
   *     responses:
   *       200:
   *         description: All Suppliers deleted
   */
  router.delete("/", controller.deleteAll);

  app.use("/api/suppliers", router);
  console.log("router for /api/suppliers initialized");
};
