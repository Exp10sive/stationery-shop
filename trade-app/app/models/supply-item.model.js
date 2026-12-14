module.exports = (sequelize, Sequelize) => {
  const SupplyItem = sequelize.define("supplyItem", {
    quantity: {
      type: Sequelize.INTEGER,
      allowNull: false,
      defaultValue: 1
    },
    unitPrice: {
      type: Sequelize.DECIMAL(10, 2),
      allowNull: false
    },
    lineTotal: {
      type: Sequelize.DECIMAL(12, 2),
      allowNull: false
    }
  });

  return SupplyItem;
};