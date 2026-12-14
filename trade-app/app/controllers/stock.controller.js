const db = require("../models");
const Stock = db.stock;
const Op = db.Sequelize.Op;
const QueryTypes = db.Sequelize.QueryTypes;

exports.create = (req, res) => {
  if (!req.body || Object.keys(req.body).length === 0) {
    res.status(400).send({ message: "Content can not be empty!" });
    return;
  }

  Stock.create(req.body)
    .then(data => res.send(data))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while creating Stock."
    }));
};

exports.findAll = (req, res) => {
  Stock.findAll()
    .then(data => res.send(data))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while retrieving Stock."
    }));
};

exports.findOne = (req, res) => {
  const id = req.params.id;

  Stock.findByPk(id)
    .then(data => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Cannot find Stock with id=${id}.` });
    })
    .catch(() => res.status(500).send({
      message: "Error retrieving Stock with id=" + id
    }));
};

exports.update = (req, res) => {
  const id = req.params.id;

  Stock.update(req.body, { where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "Stock was updated successfully." });
      else res.send({ message: `Cannot update Stock with id=${id}.` });
    })
    .catch(() => res.status(500).send({
      message: "Error updating Stock with id=" + id
    }));
};

exports.delete = (req, res) => {
  const id = req.params.id;

  Stock.destroy({ where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "Stock was deleted successfully!" });
      else res.send({ message: `Cannot delete Stock with id=${id}.` });
    })
    .catch(() => res.status(500).send({
      message: "Could not delete Stock with id=" + id
    }));
};

exports.deleteAll = (req, res) => {
  Stock.destroy({ where: {}, truncate: false })
    .then(nums => res.send({ message: `${nums} Stock were deleted successfully!` }))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while removing all Stock."
    }));
};

// Запрос 5: Получить остатки товаров на выбранном складе
exports.getStocksByWarehouse = (req, res) => {
  const warehouseId = req.params.warehouseId;

  db.sequelize.query(
    'SELECT s.* FROM stocks s WHERE s.warehouse_id = :warehouseId',
    {
      model: Stock,
      mapToModel: true,
      replacements: { warehouseId: warehouseId },
      type: QueryTypes.SELECT,
    }
  )
    .then(result => res.send(result))
    .catch(err => res.status(500).send({
      message: err.message || "Error retrieving Stocks by warehouse."
    }));
};