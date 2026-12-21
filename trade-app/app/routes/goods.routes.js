module.exports = app => {
  const controller = require("../controllers/goods.controller.js");
  var router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     Goods:
   *       type: object
   *       properties:
   *         id:
   *           type: integer
   *           example: 1
   *         name:
   *           type: string
   *           example: "Ручка гелевая синяя"
   *         article:
   *           type: string
   *           example: "PEN-001"
   *         unit:
   *           type: string
   *           example: "шт"
   *         producer:
   *           type: string
   *           example: "ErichKrause"
   *         description:
   *           type: string
   *           example: "Синяя гелевая ручка 0.5 мм"
   *         isActive:
   *           type: boolean
   *           example: true
   *         productGroupId:
   *           type: integer
   *           example: 1
   */

  /**
   * @swagger
   * /api/goods:
   *   post:
   *     summary: Create a new Goods
   *     tags: [Goods]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Goods'
   *     responses:
   *       201:
   *         description: Goods created
   */
  router.post("/", controller.create);

  /**
   * @swagger
   * /api/goods:
   *   get:
   *     summary: Retrieve all Goods
   *     tags: [Goods]
   *     responses:
   *       200:
   *         description: List of Goods
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Goods'
   */
  router.get("/", controller.findAll);

  /**
   * @swagger
   * /api/goods/paged:
   *   get:
   *     summary: Retrieve a paged list of goods
   *     tags: [Goods]
   *     parameters:
   *       - in: query
   *         name: page
   *         required: false
   *         schema:
   *           type: integer
   *         description: Page number
   *       - in: query
   *         name: size
   *         required: false
   *         schema:
   *           type: integer
   *         description: Page size
   *     responses:
   *       200:
   *         description: Successful response
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 totalItems:
   *                   type: integer
   *                 totalPages:
   *                   type: integer
   *                 currentPage:
   *                   type: integer
   *                 items:
   *                   type: array
   *                   items:
   *                     $ref: '#/components/schemas/Goods'
   */
  router.get("/paged", controller.findAllPaged);

  /**
   * @swagger
   * /api/goods/by-group/{groupId}:
   *   get:
   *     summary: Get all goods by product group ID
   *     tags: [Goods]
   *     parameters:
   *       - in: path
   *         name: groupId
   *         required: true
   *         schema:
   *           type: integer
   *         description: Product group ID
   *     responses:
   *       200:
   *         description: Successful response
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Goods'
   */
  router.get("/by-group/:groupId", controller.getGoodsByGroup);

  /**
   * @swagger
   * /api/goods/by-producer/{producer}:
   *   get:
   *     summary: Get all goods by producer
   *     tags: [Goods]
   *     parameters:
   *       - in: path
   *         name: producer
   *         required: true
   *         schema:
   *           type: string
   *         description: Producer name
   *     responses:
   *       200:
   *         description: Successful response
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Goods'
   */
  router.get("/by-producer/:producer", controller.getGoodsByProducer);

  /**
   * @swagger
   * /api/goods/{id}/goodsgroupname:
   *   get:
   *     summary: Get product group name by goods ID
   *     tags: [Goods]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Goods ID
   *     responses:
   *       200:
   *         description: Successful response
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 name:
   *                   type: string
   */
  router.get("/:id/goodsgroupname", controller.getGoodsGroupName);

  /**
   * @swagger
   * /api/goods/{id}/goodsgroup:
   *   get:
   *     summary: Get product group object by goods ID
   *     tags: [Goods]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Goods ID
   *     responses:
   *       200:
   *         description: Successful response
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ProductGroup'
   */
  router.get("/:id/goodsgroup", controller.getGoodsGroup);

  /**
   * @swagger
   * /api/goods/{id}:
   *   get:
   *     summary: Retrieve a single Goods by ID
   *     tags: [Goods]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Goods ID
   *     responses:
   *       200:
   *         description: Goods details
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Goods'
   */
  router.get("/:id", controller.findOne);

  /**
   * @swagger
   * /api/goods/{id}:
   *   put:
   *     summary: Update Goods by ID
   *     tags: [Goods]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Goods ID
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Goods'
   *     responses:
   *       200:
   *         description: Goods updated
   */
  router.put("/:id", controller.update);

  /**
   * @swagger
   * /api/goods/{id}:
   *   delete:
   *     summary: Delete Goods by ID
   *     tags: [Goods]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Goods ID
   *     responses:
   *       200:
   *         description: Goods deleted
   */
  router.delete("/:id", controller.delete);

  /**
   * @swagger
   * /api/goods:
   *   delete:
   *     summary: Delete all Goods
   *     tags: [Goods]
   *     responses:
   *       200:
   *         description: All Goods deleted
   */
  router.delete("/", controller.deleteAll);

  app.use("/api/goods", router);
  console.log("router for /api/goods initialized");
};
