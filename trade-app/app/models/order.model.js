module.exports = (sequelize, Sequelize) => {
  const Order = sequelize.define("order", {
    orderNumber: {
      type: Sequelize.STRING(40),
      allowNull: false,
      unique: true
    },
    orderDate: {
      type: Sequelize.DATE,
      allowNull: false,
      defaultValue: Sequelize.NOW
    },
    status: {
      type: Sequelize.STRING(30),
      allowNull: false,
      defaultValue: "new"
    },
    deliveryAddress: {
      type: Sequelize.STRING(255),
      allowNull: true
    },
    comment: {
      type: Sequelize.STRING(255),
      allowNull: true
    },
    totalAmount: {
      type: Sequelize.DECIMAL(12, 2),
      allowNull: false,
      defaultValue: 0.0
    }
  });

  return Order;
};