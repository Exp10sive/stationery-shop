const db = require("../models");
const Order = db.order;
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
  if (!req.body || Object.keys(req.body).length === 0) {
    res.status(400).send({ message: "Content can not be empty!" });
    return;
  }

  Order.create(req.body)
    .then(data => res.send(data))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while creating Order."
    }));
};

exports.findAll = (req, res) => {
  const q = req.query.orderNumber;
  var condition = q ? { orderNumber: { [Op.iLike]: `%${q}%` } } : null;

  Order.findAll({ where: condition })
    .then(data => res.send(data))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while retrieving Order."
    }));
};

exports.findOne = (req, res) => {
  const id = req.params.id;

  Order.findByPk(id)
    .then(data => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Cannot find Order with id=${id}.` });
    })
    .catch(() => res.status(500).send({
      message: "Error retrieving Order with id=" + id
    }));
};

exports.update = (req, res) => {
  const id = req.params.id;

  Order.update(req.body, { where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "Order was updated successfully." });
      else res.send({ message: `Cannot update Order with id=${id}.` });
    })
    .catch(() => res.status(500).send({
      message: "Error updating Order with id=" + id
    }));
};

exports.delete = (req, res) => {
  const id = req.params.id;

  Order.destroy({ where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "Order was deleted successfully!" });
      else res.send({ message: `Cannot delete Order with id=${id}.` });
    })
    .catch(() => res.status(500).send({
      message: "Could not delete Order with id=" + id
    }));
};

exports.deleteAll = (req, res) => {
  Order.destroy({ where: {}, truncate: false })
    .then(nums => res.send({ message: `${nums} Order were deleted successfully!` }))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while removing all Order."
    }));
};