const db = require("../models");
const ProductGroup = db.productGroup;
const Op = db.Sequelize.Op;

// Создание новой группы товаров
exports.create = (req, res) => {
  if (!req.body.name) {
    res.status(400).send({
      message: "Content can not be empty! Field 'name' is required."
    });
    return;
  }

  const productGroup = {
    name: req.body.name,
    description: req.body.description,
    parentGroupId: req.body.parentGroupId || null
  };

  ProductGroup.create(productGroup)
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message:
          err.message || "Some error occurred while creating the ProductGroup."
      });
    });
};

// Получение всех групп товаров (с фильтром по ?name=...)
exports.findAll = (req, res) => {
  const name = req.query.name;
  var condition = name ? { name: { [Op.iLike]: `%${name}%` } } : null;

  ProductGroup.findAll({ where: condition })
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message:
          err.message || "Some error occurred while retrieving product groups."
      });
    });
};

// Получение одной группы товаров по id
exports.findOne = (req, res) => {
  const id = req.params.id;

  ProductGroup.findByPk(id)
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({
          message: `Cannot find ProductGroup with id=${id}.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error retrieving ProductGroup with id=" + id
      });
    });
};

// Обновление группы товаров по id
exports.update = (req, res) => {
  const id = req.params.id;

  ProductGroup.update(req.body, {
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "ProductGroup was updated successfully."
        });
      } else {
        res.send({
          message: `Cannot update ProductGroup with id=${id}. Maybe ProductGroup was not found or req.body is empty!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error updating ProductGroup with id=" + id
      });
    });
};

// Удаление группы товаров по id
exports.delete = (req, res) => {
  const id = req.params.id;

  ProductGroup.destroy({
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "ProductGroup was deleted successfully!"
        });
      } else {
        res.send({
          message: `Cannot delete ProductGroup with id=${id}. Maybe ProductGroup was not found!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Could not delete ProductGroup with id=" + id
      });
    });
};

// Удаление всех групп товаров
exports.deleteAll = (req, res) => {
  ProductGroup.destroy({
    where: {},
    truncate: false
  })
    .then(nums => {
      res.send({ message: `${nums} ProductGroups were deleted successfully!` });
    })
    .catch(err => {
      res.status(500).send({
        message:
          err.message || "Some error occurred while removing all product groups."
      });
    });
};