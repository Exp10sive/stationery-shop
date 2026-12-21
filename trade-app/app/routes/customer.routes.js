module.exports = app => {
  const controller = require("../controllers/customer.controller.js");
  var router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     Customer:
   *       type: object
   *       properties:
   *         id:
   *           type: integer
   *           example: 1
   *         fullName:
   *           type: string
   *           example: "Иванов Иван Иванович"
   *         phone:
   *           type: string
   *           example: "+79991234567"
   *         email:
   *           type: string
   *           example: "ivanov@example.com"
   */

  /**
   * @swagger
   * /api/customers:
   *   post:
   *     summary: Create a new Customer
   *     tags: [Customers]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Customer'
   *     responses:
   *       201:
   *         description: Customer created
   */
  router.post("/", controller.create);

  /**
   * @swagger
   * /api/customers:
   *   get:
   *     summary: Retrieve all Customers
   *     tags: [Customers]
   *     responses:
   *       200:
   *         description: List of Customers
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Customer'
   */
  router.get("/", controller.findAll);

  /**
   * @swagger
   * /api/customers/{id}:
   *   get:
   *     summary: Retrieve a single Customer by ID
   *     tags: [Customers]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Customer ID
   *     responses:
   *       200:
   *         description: Customer details
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Customer'
   */
  router.get("/:id", controller.findOne);

  /**
   * @swagger
   * /api/customers/{id}:
   *   put:
   *     summary: Update Customer by ID
   *     tags: [Customers]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Customer ID
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Customer'
   *     responses:
   *       200:
   *         description: Customer updated
   */
  router.put("/:id", controller.update);

  /**
   * @swagger
   * /api/customers/{id}:
   *   delete:
   *     summary: Delete Customer by ID
   *     tags: [Customers]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Customer ID
   *     responses:
   *       200:
   *         description: Customer deleted
   */
  router.delete("/:id", controller.delete);

  /**
   * @swagger
   * /api/customers:
   *   delete:
   *     summary: Delete all Customers
   *     tags: [Customers]
   *     responses:
   *       200:
   *         description: All Customers deleted
   */
  router.delete("/", controller.deleteAll);

  app.use("/api/customers", router);
  console.log("router for /api/customers initialized");
};
