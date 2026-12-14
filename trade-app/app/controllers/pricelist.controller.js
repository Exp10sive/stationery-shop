const db = require("../models");
const PriceList = db.priceList;
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
  if (!req.body || Object.keys(req.body).length === 0) {
    res.status(400).send({ message: "Content can not be empty!" });
    return;
  }

  PriceList.create(req.body)
    .then(data => res.send(data))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while creating PriceList."
    }));
};

exports.findAll = (req, res) => {
  const q = req.query.category;
  var condition = q ? { category: { [Op.iLike]: `%${q}%` } } : null;

  PriceList.findAll({ where: condition })
    .then(data => res.send(data))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while retrieving PriceList."
    }));
};

exports.findOne = (req, res) => {
  const id = req.params.id;

  PriceList.findByPk(id)
    .then(data => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Cannot find PriceList with id=${id}.` });
    })
    .catch(() => res.status(500).send({
      message: "Error retrieving PriceList with id=" + id
    }));
};

exports.update = (req, res) => {
  const id = req.params.id;

  PriceList.update(req.body, { where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "PriceList was updated successfully." });
      else res.send({ message: `Cannot update PriceList with id=${id}.` });
    })
    .catch(() => res.status(500).send({
      message: "Error updating PriceList with id=" + id
    }));
};

exports.delete = (req, res) => {
  const id = req.params.id;

  PriceList.destroy({ where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "PriceList was deleted successfully!" });
      else res.send({ message: `Cannot delete PriceList with id=${id}.` });
    })
    .catch(() => res.status(500).send({
      message: "Could not delete PriceList with id=" + id
    }));
};

exports.deleteAll = (req, res) => {
  PriceList.destroy({ where: {}, truncate: false })
    .then(nums => res.send({ message: `${nums} PriceList were deleted successfully!` }))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while removing all PriceList."
    }));
};