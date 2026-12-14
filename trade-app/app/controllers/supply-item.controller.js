const db = require("../models");
const SupplyItem = db.supplyItem;
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
  if (!req.body || Object.keys(req.body).length === 0) {
    res.status(400).send({ message: "Content can not be empty!" });
    return;
  }

  SupplyItem.create(req.body)
    .then(data => res.send(data))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while creating SupplyItem."
    }));
};

exports.findAll = (req, res) => {
  SupplyItem.findAll()
    .then(data => res.send(data))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while retrieving SupplyItem."
    }));
};

exports.findOne = (req, res) => {
  const id = req.params.id;

  SupplyItem.findByPk(id)
    .then(data => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Cannot find SupplyItem with id=${id}.` });
    })
    .catch(() => res.status(500).send({
      message: "Error retrieving SupplyItem with id=" + id
    }));
};

exports.update = (req, res) => {
  const id = req.params.id;

  SupplyItem.update(req.body, { where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "SupplyItem was updated successfully." });
      else res.send({ message: `Cannot update SupplyItem with id=${id}.` });
    })
    .catch(() => res.status(500).send({
      message: "Error updating SupplyItem with id=" + id
    }));
};

exports.delete = (req, res) => {
  const id = req.params.id;

  SupplyItem.destroy({ where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "SupplyItem was deleted successfully!" });
      else res.send({ message: `Cannot delete SupplyItem with id=${id}.` });
    })
    .catch(() => res.status(500).send({
      message: "Could not delete SupplyItem with id=" + id
    }));
};

exports.deleteAll = (req, res) => {
  SupplyItem.destroy({ where: {}, truncate: false })
    .then(nums => res.send({ message: `${nums} SupplyItem were deleted successfully!` }))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while removing all SupplyItem."
    }));
};