module.exports = app => {
  const controller = require("../controllers/product-group.controller.js");
  var router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     ProductGroup:
   *       type: object
   *       properties:
   *         id:
   *           type: integer
   *           example: 1
   *         name:
   *           type: string
   *           example: "Письменные принадлежности"
   *         description:
   *           type: string
   *           example: "Ручки, карандаши, маркеры"
   *         parentGroupId:
   *           type: integer
   *           example: null
   */

  /**
   * @swagger
   * /api/productgroups:
   *   post:
   *     summary: Create a new ProductGroup
   *     tags: [ProductGroups]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/ProductGroup'
   *     responses:
   *       201:
   *         description: ProductGroup created
   */
  router.post("/", controller.create);

  /**
   * @swagger
   * /api/productgroups:
   *   get:
   *     summary: Retrieve all ProductGroups
   *     tags: [ProductGroups]
   *     responses:
   *       200:
   *         description: List of ProductGroups
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/ProductGroup'
   */
  router.get("/", controller.findAll);

  /**
   * @swagger
   * /api/productgroups/{id}:
   *   get:
   *     summary: Retrieve a single ProductGroup by ID
   *     tags: [ProductGroups]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: ProductGroup ID
   *     responses:
   *       200:
   *         description: ProductGroup details
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ProductGroup'
   */
  router.get("/:id", controller.findOne);

  /**
   * @swagger
   * /api/productgroups/{id}:
   *   put:
   *     summary: Update ProductGroup by ID
   *     tags: [ProductGroups]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: ProductGroup ID
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/ProductGroup'
   *     responses:
   *       200:
   *         description: ProductGroup updated
   */
  router.put("/:id", controller.update);

  /**
   * @swagger
   * /api/productgroups/{id}:
   *   delete:
   *     summary: Delete ProductGroup by ID
   *     tags: [ProductGroups]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: ProductGroup ID
   *     responses:
   *       200:
   *         description: ProductGroup deleted
   */
  router.delete("/:id", controller.delete);

  /**
   * @swagger
   * /api/productgroups:
   *   delete:
   *     summary: Delete all ProductGroups
   *     tags: [ProductGroups]
   *     responses:
   *       200:
   *         description: All ProductGroups deleted
   */
  router.delete("/", controller.deleteAll);

  app.use("/api/productgroups", router);
  console.log("router for /api/productgroups initialized");
};
