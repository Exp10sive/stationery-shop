module.exports = (sequelize, Sequelize) => {
  const Supply = sequelize.define("supply", {
    supplyNumber: {
      type: Sequelize.STRING(40),
      allowNull: false,
      unique: true
    },
    supplyDate: {
      type: Sequelize.DATE,
      allowNull: false,
      defaultValue: Sequelize.NOW
    },
    status: {
      type: Sequelize.STRING(30),
      allowNull: false,
      defaultValue: "received"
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

  return Supply;
};