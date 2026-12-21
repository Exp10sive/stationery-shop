const db = require("../models");
const Goods = db.goods;
const ProductGroup = db.productGroup;
const Op = db.Sequelize.Op;
const QueryTypes = db.Sequelize.QueryTypes;

exports.create = (req, res) => {
  if (!req.body || Object.keys(req.body).length === 0) {
    res.status(400).send({ message: "Content can not be empty!" });
    return;
  }

  Goods.create(req.body)
    .then(data => res.send(data))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while creating Goods."
    }));
};

exports.findAll = (req, res) => {
  const q = req.query.name;
  var condition = q ? { name: { [Op.iLike]: `%${q}%` } } : null;

  Goods.findAll({ where: condition })
    .then(data => res.send(data))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while retrieving Goods."
    }));
};

exports.findOne = (req, res) => {
  const id = req.params.id;

  Goods.findByPk(id)
    .then(data => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Cannot find Goods with id=${id}.` });
    })
    .catch(() => res.status(500).send({
      message: "Error retrieving Goods with id=" + id
    }));
};

exports.update = (req, res) => {
  const id = req.params.id;

  Goods.update(req.body, { where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "Goods was updated successfully." });
      else res.send({ message: `Cannot update Goods with id=${id}.` });
    })
    .catch(() => res.status(500).send({
      message: "Error updating Goods with id=" + id
    }));
};

exports.delete = (req, res) => {
  const id = req.params.id;

  Goods.destroy({ where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "Goods was deleted successfully!" });
      else res.send({ message: `Cannot delete Goods with id=${id}.` });
    })
    .catch(() => res.status(500).send({
      message: "Could not delete Goods with id=" + id
    }));
};

exports.deleteAll = (req, res) => {
  Goods.destroy({ where: {}, truncate: false })
    .then(nums => res.send({ message: `${nums} Goods were deleted successfully!` }))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while removing all Goods."
    }));
};

exports.getGoodsGroupName = (req, res) => {
  const id = req.params.id;

  db.sequelize.query(
    `SELECT pg.name FROM productgroups pg LEFT JOIN goods g ON pg.id = g.product_group_id WHERE g.id = ${id}`,
    {
      type: QueryTypes.SELECT,
    }
  )
    .then(result => {
      res.send({
        name: (result[0] && result[0].name) ? result[0].name : "NO_NAME_ERROR"
      });
    })
    .catch(err => {
      res.status(500).send({
        message:
          err.message || "Some error occurred while getting product group name."
      });
    });
};

exports.getGoodsGroup = (req, res) => {
  const id = req.params.id;

  db.sequelize.query(
    'SELECT pg.* FROM productgroups pg LEFT JOIN goods g ON pg.id = g.product_group_id WHERE g.id = :id',
    {
      model: ProductGroup,
      mapToModel: true,
      replacements: { id: id },
      type: QueryTypes.SELECT,
    }
  )
    .then(result => {
      console.log(JSON.stringify(result[0]));
      res.send(result[0]);
    })
    .catch(err => {
      res.status(500).send({
        message:
          err.message || "Some error occurred while getting product group."
      });
    });
};

// Запрос 1: Получить все товары заданной категории
exports.getGoodsByGroup = (req, res) => {
  const groupId = req.params.groupId;

  db.sequelize.query(
    'SELECT g.* FROM goods g WHERE g.product_group_id = :groupId',
    {
      model: Goods,
      mapToModel: true,
      replacements: { groupId: groupId },
      type: QueryTypes.SELECT,
    }
  )
    .then(result => res.send(result))
    .catch(err => res.status(500).send({
      message: err.message || "Error retrieving Goods by group."
    }));
};

// Запрос 2: Получить все товары заданного производителя
exports.getGoodsByProducer = (req, res) => {
  const producer = req.params.producer;

  db.sequelize.query(
    'SELECT g.* FROM goods g WHERE g.producer = :producer',
    {
      model: Goods,
      mapToModel: true,
      replacements: { producer: producer },
      type: QueryTypes.SELECT,
    }
  )
    .then(result => res.send(result))
    .catch(err => res.status(500).send({
      message: err.message || "Error retrieving Goods by producer."
    }));
};

// Пункт 7: Постраничная выгрузка списка товаров
exports.findAllPaged = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const size = parseInt(req.query.size) || 10;
  const offset = (page - 1) * size;

  try {
    const { count, rows } = await Goods.findAndCountAll({
      limit: size,
      offset: offset,
    });

    res.json({
      totalItems: count,
      totalPages: Math.ceil(count / size),
      currentPage: page,
      items: rows,
    });
  } catch (error) {
    console.error("Error fetching items:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};