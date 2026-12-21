module.exports = app => {
  const controller = require("../controllers/order.controller.js");
  var router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     Order:
   *       type: object
   *       properties:
   *         id:
   *           type: integer
   *           example: 1
   *         orderNumber:
   *           type: string
   *           example: "ORD-001"
   *         status:
   *           type: string
   *           example: "new"
   *         deliveryAddress:
   *           type: string
   *           example: "ул. Ленина, д. 10"
   *         totalAmount:
   *           type: number
   *           example: 150
   *         comment:
   *           type: string
   *           example: "Доставка до 18:00"
   *         customerId:
   *           type: integer
   *           example: 1
   *         employeeId:
   *           type: integer
   *           example: 1
   */

  /**
   * @swagger
   * /api/orders:
   *   post:
   *     summary: Create a new Order
   *     tags: [Orders]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Order'
   *     responses:
   *       201:
   *         description: Order created
   */
  router.post("/", controller.create);

  /**
   * @swagger
   * /api/orders:
   *   get:
   *     summary: Retrieve all Orders
   *     tags: [Orders]
   *     responses:
   *       200:
   *         description: List of Orders
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Order'
   */
  router.get("/", controller.findAll);

  /**
   * @swagger
   * /api/orders/by-customer/{customerId}:
   *   get:
   *     summary: Get all orders by customer ID
   *     tags: [Orders]
   *     parameters:
   *       - in: path
   *         name: customerId
   *         required: true
   *         schema:
   *           type: integer
   *         description: Customer ID
   *     responses:
   *       200:
   *         description: Successful response
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Order'
   */
  router.get("/by-customer/:customerId", controller.getOrdersByCustomer);

  /**
   * @swagger
   * /api/orders/by-status/{status}:
   *   get:
   *     summary: Get all orders by status
   *     tags: [Orders]
   *     parameters:
   *       - in: path
   *         name: status
   *         required: true
   *         schema:
   *           type: string
   *         description: Order status
   *     responses:
   *       200:
   *         description: Successful response
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Order'
   */
  router.get("/by-status/:status", controller.getOrdersByStatus);

  /**
   * @swagger
   * /api/orders/{id}:
   *   get:
   *     summary: Retrieve a single Order by ID
   *     tags: [Orders]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Order ID
   *     responses:
   *       200:
   *         description: Order details
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Order'
   */
  router.get("/:id", controller.findOne);

  /**
   * @swagger
   * /api/orders/{id}:
   *   put:
   *     summary: Update Order by ID
   *     tags: [Orders]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Order ID
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Order'
   *     responses:
   *       200:
   *         description: Order updated
   */
  router.put("/:id", controller.update);

  /**
   * @swagger
   * /api/orders/{id}:
   *   delete:
   *     summary: Delete Order by ID
   *     tags: [Orders]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Order ID
   *     responses:
   *       200:
   *         description: Order deleted
   */
  router.delete("/:id", controller.delete);

  /**
   * @swagger
   * /api/orders:
   *   delete:
   *     summary: Delete all Orders
   *     tags: [Orders]
   *     responses:
   *       200:
   *         description: All Orders deleted
   */
  router.delete("/", controller.deleteAll);

  app.use("/api/orders", router);
  console.log("router for /api/orders initialized");
};
