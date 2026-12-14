const db = require("../models");
const Warehouse = db.warehouse;
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
  if (!req.body || Object.keys(req.body).length === 0) {
    res.status(400).send({ message: "Content can not be empty!" });
    return;
  }

  Warehouse.create(req.body)
    .then(data => res.send(data))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while creating Warehouse."
    }));
};

exports.findAll = (req, res) => {
  const q = req.query.name;
  var condition = q ? { name: { [Op.iLike]: `%${q}%` } } : null;

  Warehouse.findAll({ where: condition })
    .then(data => res.send(data))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while retrieving Warehouse."
    }));
};

exports.findOne = (req, res) => {
  const id = req.params.id;

  Warehouse.findByPk(id)
    .then(data => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Cannot find Warehouse with id=${id}.` });
    })
    .catch(() => res.status(500).send({
      message: "Error retrieving Warehouse with id=" + id
    }));
};

exports.update = (req, res) => {
  const id = req.params.id;

  Warehouse.update(req.body, { where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "Warehouse was updated successfully." });
      else res.send({ message: `Cannot update Warehouse with id=${id}.` });
    })
    .catch(() => res.status(500).send({
      message: "Error updating Warehouse with id=" + id
    }));
};

exports.delete = (req, res) => {
  const id = req.params.id;

  Warehouse.destroy({ where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "Warehouse was deleted successfully!" });
      else res.send({ message: `Cannot delete Warehouse with id=${id}.` });
    })
    .catch(() => res.status(500).send({
      message: "Could not delete Warehouse with id=" + id
    }));
};

exports.deleteAll = (req, res) => {
  Warehouse.destroy({ where: {}, truncate: false })
    .then(nums => res.send({ message: `${nums} Warehouse were deleted successfully!` }))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while removing all Warehouse."
    }));
};