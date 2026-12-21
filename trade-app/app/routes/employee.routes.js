module.exports = app => {
  const controller = require("../controllers/employee.controller.js");
  var router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     Employee:
   *       type: object
   *       properties:
   *         id:
   *           type: integer
   *           example: 1
   *         fullName:
   *           type: string
   *           example: "Петров Пётр Петрович"
   *         position:
   *           type: string
   *           example: "Менеджер"
   *         phone:
   *           type: string
   *           example: "+79997654321"
   *         email:
   *           type: string
   *           example: "petrov@example.com"
   */

  /**
   * @swagger
   * /api/employees:
   *   post:
   *     summary: Create a new Employee
   *     tags: [Employees]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Employee'
   *     responses:
   *       201:
   *         description: Employee created
   */
  router.post("/", controller.create);

  /**
   * @swagger
   * /api/employees:
   *   get:
   *     summary: Retrieve all Employees
   *     tags: [Employees]
   *     responses:
   *       200:
   *         description: List of Employees
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Employee'
   */
  router.get("/", controller.findAll);

  /**
   * @swagger
   * /api/employees/{id}:
   *   get:
   *     summary: Retrieve a single Employee by ID
   *     tags: [Employees]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Employee ID
   *     responses:
   *       200:
   *         description: Employee details
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Employee'
   */
  router.get("/:id", controller.findOne);

  /**
   * @swagger
   * /api/employees/{id}:
   *   put:
   *     summary: Update Employee by ID
   *     tags: [Employees]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Employee ID
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Employee'
   *     responses:
   *       200:
   *         description: Employee updated
   */
  router.put("/:id", controller.update);

  /**
   * @swagger
   * /api/employees/{id}:
   *   delete:
   *     summary: Delete Employee by ID
   *     tags: [Employees]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Employee ID
   *     responses:
   *       200:
   *         description: Employee deleted
   */
  router.delete("/:id", controller.delete);

  /**
   * @swagger
   * /api/employees:
   *   delete:
   *     summary: Delete all Employees
   *     tags: [Employees]
   *     responses:
   *       200:
   *         description: All Employees deleted
   */
  router.delete("/", controller.deleteAll);

  app.use("/api/employees", router);
  console.log("router for /api/employees initialized");
};
