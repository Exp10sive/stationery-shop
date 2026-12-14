const db = require("../models");
const OrderItem = db.orderItem;
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
  if (!req.body || Object.keys(req.body).length === 0) {
    res.status(400).send({ message: "Content can not be empty!" });
    return;
  }

  OrderItem.create(req.body)
    .then(data => res.send(data))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while creating OrderItem."
    }));
};

exports.findAll = (req, res) => {
  OrderItem.findAll()
    .then(data => res.send(data))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while retrieving OrderItem."
    }));
};

exports.findOne = (req, res) => {
  const id = req.params.id;

  OrderItem.findByPk(id)
    .then(data => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Cannot find OrderItem with id=${id}.` });
    })
    .catch(() => res.status(500).send({
      message: "Error retrieving OrderItem with id=" + id
    }));
};

exports.update = (req, res) => {
  const id = req.params.id;

  OrderItem.update(req.body, { where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "OrderItem was updated successfully." });
      else res.send({ message: `Cannot update OrderItem with id=${id}.` });
    })
    .catch(() => res.status(500).send({
      message: "Error updating OrderItem with id=" + id
    }));
};

exports.delete = (req, res) => {
  const id = req.params.id;

  OrderItem.destroy({ where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "OrderItem was deleted successfully!" });
      else res.send({ message: `Cannot delete OrderItem with id=${id}.` });
    })
    .catch(() => res.status(500).send({
      message: "Could not delete OrderItem with id=" + id
    }));
};

exports.deleteAll = (req, res) => {
  OrderItem.destroy({ where: {}, truncate: false })
    .then(nums => res.send({ message: `${nums} OrderItem were deleted successfully!` }))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while removing all OrderItem."
    }));
};