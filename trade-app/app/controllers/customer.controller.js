const db = require("../models");
const Customer = db.customer;
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
  if (!req.body || Object.keys(req.body).length === 0) {
    res.status(400).send({ message: "Content can not be empty!" });
    return;
  }

  Customer.create(req.body)
    .then(data => res.send(data))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while creating Customer."
    }));
};

exports.findAll = (req, res) => {
  const q = req.query.fullName;
  var condition = q ? { fullName: { [Op.iLike]: `%${q}%` } } : null;

  Customer.findAll({ where: condition })
    .then(data => res.send(data))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while retrieving Customer."
    }));
};

exports.findOne = (req, res) => {
  const id = req.params.id;

  Customer.findByPk(id)
    .then(data => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Cannot find Customer with id=${id}.` });
    })
    .catch(() => res.status(500).send({
      message: "Error retrieving Customer with id=" + id
    }));
};

exports.update = (req, res) => {
  const id = req.params.id;

  Customer.update(req.body, { where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "Customer was updated successfully." });
      else res.send({ message: `Cannot update Customer with id=${id}.` });
    })
    .catch(() => res.status(500).send({
      message: "Error updating Customer with id=" + id
    }));
};

exports.delete = (req, res) => {
  const id = req.params.id;

  Customer.destroy({ where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "Customer was deleted successfully!" });
      else res.send({ message: `Cannot delete Customer with id=${id}.` });
    })
    .catch(() => res.status(500).send({
      message: "Could not delete Customer with id=" + id
    }));
};

exports.deleteAll = (req, res) => {
  Customer.destroy({ where: {}, truncate: false })
    .then(nums => res.send({ message: `${nums} Customer were deleted successfully!` }))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while removing all Customer."
    }));
};