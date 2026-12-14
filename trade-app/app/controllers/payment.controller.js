const db = require("../models");
const Payment = db.payment;
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
  if (!req.body || Object.keys(req.body).length === 0) {
    res.status(400).send({ message: "Content can not be empty!" });
    return;
  }

  Payment.create(req.body)
    .then(data => res.send(data))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while creating Payment."
    }));
};

exports.findAll = (req, res) => {
  const q = req.query.transactionNo;
  var condition = q ? { transactionNo: { [Op.iLike]: `%${q}%` } } : null;

  Payment.findAll({ where: condition })
    .then(data => res.send(data))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while retrieving Payment."
    }));
};

exports.findOne = (req, res) => {
  const id = req.params.id;

  Payment.findByPk(id)
    .then(data => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Cannot find Payment with id=${id}.` });
    })
    .catch(() => res.status(500).send({
      message: "Error retrieving Payment with id=" + id
    }));
};

exports.update = (req, res) => {
  const id = req.params.id;

  Payment.update(req.body, { where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "Payment was updated successfully." });
      else res.send({ message: `Cannot update Payment with id=${id}.` });
    })
    .catch(() => res.status(500).send({
      message: "Error updating Payment with id=" + id
    }));
};

exports.delete = (req, res) => {
  const id = req.params.id;

  Payment.destroy({ where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "Payment was deleted successfully!" });
      else res.send({ message: `Cannot delete Payment with id=${id}.` });
    })
    .catch(() => res.status(500).send({
      message: "Could not delete Payment with id=" + id
    }));
};

exports.deleteAll = (req, res) => {
  Payment.destroy({ where: {}, truncate: false })
    .then(nums => res.send({ message: `${nums} Payment were deleted successfully!` }))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while removing all Payment."
    }));
};