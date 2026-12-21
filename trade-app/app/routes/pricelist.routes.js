module.exports = app => {
  const controller = require("../controllers/pricelist.controller.js");
  var router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     Pricelist:
   *       type: object
   *       properties:
   *         id:
   *           type: integer
   *           example: 1
   *         price:
   *           type: number
   *           example: 65
   *         goodsId:
   *           type: integer
   *           example: 1
   */

  /**
   * @swagger
   * /api/pricelists:
   *   post:
   *     summary: Create a new Pricelist
   *     tags: [Pricelists]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Pricelist'
   *     responses:
   *       201:
   *         description: Pricelist created
   */
  router.post("/", controller.create);

  /**
   * @swagger
   * /api/pricelists:
   *   get:
   *     summary: Retrieve all Pricelists
   *     tags: [Pricelists]
   *     responses:
   *       200:
   *         description: List of Pricelists
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Pricelist'
   */
  router.get("/", controller.findAll);

  /**
   * @swagger
   * /api/pricelists/{id}:
   *   get:
   *     summary: Retrieve a single Pricelist by ID
   *     tags: [Pricelists]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Pricelist ID
   *     responses:
   *       200:
   *         description: Pricelist details
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Pricelist'
   */
  router.get("/:id", controller.findOne);

  /**
   * @swagger
   * /api/pricelists/{id}:
   *   put:
   *     summary: Update Pricelist by ID
   *     tags: [Pricelists]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Pricelist ID
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Pricelist'
   *     responses:
   *       200:
   *         description: Pricelist updated
   */
  router.put("/:id", controller.update);

  /**
   * @swagger
   * /api/pricelists/{id}:
   *   delete:
   *     summary: Delete Pricelist by ID
   *     tags: [Pricelists]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Pricelist ID
   *     responses:
   *       200:
   *         description: Pricelist deleted
   */
  router.delete("/:id", controller.delete);

  /**
   * @swagger
   * /api/pricelists:
   *   delete:
   *     summary: Delete all Pricelists
   *     tags: [Pricelists]
   *     responses:
   *       200:
   *         description: All Pricelists deleted
   */
  router.delete("/", controller.deleteAll);

  app.use("/api/pricelists", router);
  console.log("router for /api/pricelists initialized");
};
