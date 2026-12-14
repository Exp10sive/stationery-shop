module.exports = (sequelize, Sequelize) => {
  const Supplier = sequelize.define("supplier", {
    name: {
      type: Sequelize.STRING(150),
      allowNull: false,
      unique: true
    },
    inn: {
      type: Sequelize.STRING(20),
      allowNull: true,
      unique: true
    },
    contactPerson: {
      type: Sequelize.STRING(120),
      allowNull: true
    },
    phone: {
      type: Sequelize.STRING(30),
      allowNull: true
    },
    email: {
      type: Sequelize.STRING(120),
      allowNull: true
    },
    address: {
      type: Sequelize.STRING(255),
      allowNull: true
    }
  });

  return Supplier;
};