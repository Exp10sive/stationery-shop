const db = require("../models");
const Supply = db.supply;
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
  if (!req.body || Object.keys(req.body).length === 0) {
    res.status(400).send({ message: "Content can not be empty!" });
    return;
  }

  Supply.create(req.body)
    .then(data => res.send(data))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while creating Supply."
    }));
};

exports.findAll = (req, res) => {
  const q = req.query.supplyNumber;
  var condition = q ? { supplyNumber: { [Op.iLike]: `%${q}%` } } : null;

  Supply.findAll({ where: condition })
    .then(data => res.send(data))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while retrieving Supply."
    }));
};

exports.findOne = (req, res) => {
  const id = req.params.id;

  Supply.findByPk(id)
    .then(data => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Cannot find Supply with id=${id}.` });
    })
    .catch(() => res.status(500).send({
      message: "Error retrieving Supply with id=" + id
    }));
};

exports.update = (req, res) => {
  const id = req.params.id;

  Supply.update(req.body, { where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "Supply was updated successfully." });
      else res.send({ message: `Cannot update Supply with id=${id}.` });
    })
    .catch(() => res.status(500).send({
      message: "Error updating Supply with id=" + id
    }));
};

exports.delete = (req, res) => {
  const id = req.params.id;

  Supply.destroy({ where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "Supply was deleted successfully!" });
      else res.send({ message: `Cannot delete Supply with id=${id}.` });
    })
    .catch(() => res.status(500).send({
      message: "Could not delete Supply with id=" + id
    }));
};

exports.deleteAll = (req, res) => {
  Supply.destroy({ where: {}, truncate: false })
    .then(nums => res.send({ message: `${nums} Supply were deleted successfully!` }))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while removing all Supply."
    }));
};