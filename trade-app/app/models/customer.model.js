module.exports = (sequelize, Sequelize) => {
  const Customer = sequelize.define("customer", {
    fullName: {
      type: Sequelize.STRING(150),
      allowNull: false
    },
    phone: {
      type: Sequelize.STRING(30),
      allowNull: false,
      unique: true
    },
    email: {
      type: Sequelize.STRING(120),
      allowNull: true,
      unique: true
    },
    address: {
      type: Sequelize.STRING(255),
      allowNull: true
    },
    companyName: {
      type: Sequelize.STRING(150),
      allowNull: true
    },
    isActive: {
      type: Sequelize.BOOLEAN,
      allowNull: false,
      defaultValue: true
    }
  });

  return Customer;
};