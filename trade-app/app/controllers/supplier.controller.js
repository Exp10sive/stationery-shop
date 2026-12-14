const db = require("../models");
const Supplier = db.supplier;
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
  if (!req.body || Object.keys(req.body).length === 0) {
    res.status(400).send({ message: "Content can not be empty!" });
    return;
  }

  Supplier.create(req.body)
    .then(data => res.send(data))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while creating Supplier."
    }));
};

exports.findAll = (req, res) => {
  const q = req.query.name;
  var condition = q ? { name: { [Op.iLike]: `%${q}%` } } : null;

  Supplier.findAll({ where: condition })
    .then(data => res.send(data))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while retrieving Supplier."
    }));
};

exports.findOne = (req, res) => {
  const id = req.params.id;

  Supplier.findByPk(id)
    .then(data => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Cannot find Supplier with id=${id}.` });
    })
    .catch(() => res.status(500).send({
      message: "Error retrieving Supplier with id=" + id
    }));
};

exports.update = (req, res) => {
  const id = req.params.id;

  Supplier.update(req.body, { where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "Supplier was updated successfully." });
      else res.send({ message: `Cannot update Supplier with id=${id}.` });
    })
    .catch(() => res.status(500).send({
      message: "Error updating Supplier with id=" + id
    }));
};

exports.delete = (req, res) => {
  const id = req.params.id;

  Supplier.destroy({ where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "Supplier was deleted successfully!" });
      else res.send({ message: `Cannot delete Supplier with id=${id}.` });
    })
    .catch(() => res.status(500).send({
      message: "Could not delete Supplier with id=" + id
    }));
};

exports.deleteAll = (req, res) => {
  Supplier.destroy({ where: {}, truncate: false })
    .then(nums => res.send({ message: `${nums} Supplier were deleted successfully!` }))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while removing all Supplier."
    }));
};