module.exports = app => {
  const controller = require("../controllers/payment.controller.js");
  var router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     Payment:
   *       type: object
   *       properties:
   *         id:
   *           type: integer
   *           example: 1
   *         amount:
   *           type: number
   *           example: 150
   *         method:
   *           type: string
   *           example: "card"
   *         status:
   *           type: string
   *           example: "Успешно"
   *         transactionNo:
   *           type: string
   *           example: "TXN-001"
   *         orderId:
   *           type: integer
   *           example: 1
   */

  /**
   * @swagger
   * /api/payments:
   *   post:
   *     summary: Create a new Payment
   *     tags: [Payments]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Payment'
   *     responses:
   *       201:
   *         description: Payment created
   */
  router.post("/", controller.create);

  /**
   * @swagger
   * /api/payments:
   *   get:
   *     summary: Retrieve all Payments
   *     tags: [Payments]
   *     responses:
   *       200:
   *         description: List of Payments
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Payment'
   */
  router.get("/", controller.findAll);

  /**
   * @swagger
   * /api/payments/by-order/{orderId}:
   *   get:
   *     summary: Get all payments by order ID
   *     tags: [Payments]
   *     parameters:
   *       - in: path
   *         name: orderId
   *         required: true
   *         schema:
   *           type: integer
   *         description: Order ID
   *     responses:
   *       200:
   *         description: Successful response
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Payment'
   */
  router.get("/by-order/:orderId", controller.getPaymentsByOrder);

  /**
   * @swagger
   * /api/payments/{id}:
   *   get:
   *     summary: Retrieve a single Payment by ID
   *     tags: [Payments]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Payment ID
   *     responses:
   *       200:
   *         description: Payment details
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Payment'
   */
  router.get("/:id", controller.findOne);

  /**
   * @swagger
   * /api/payments/{id}:
   *   put:
   *     summary: Update Payment by ID
   *     tags: [Payments]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Payment ID
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Payment'
   *     responses:
   *       200:
   *         description: Payment updated
   */
  router.put("/:id", controller.update);

  /**
   * @swagger
   * /api/payments/{id}:
   *   delete:
   *     summary: Delete Payment by ID
   *     tags: [Payments]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Payment ID
   *     responses:
   *       200:
   *         description: Payment deleted
   */
  router.delete("/:id", controller.delete);

  /**
   * @swagger
   * /api/payments:
   *   delete:
   *     summary: Delete all Payments
   *     tags: [Payments]
   *     responses:
   *       200:
   *         description: All Payments deleted
   */
  router.delete("/", controller.deleteAll);

  app.use("/api/payments", router);
  console.log("router for /api/payments initialized");
};
