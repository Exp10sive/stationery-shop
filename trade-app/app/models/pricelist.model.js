module.exports = (sequelize, Sequelize) => {
  const PriceList = sequelize.define("pricelist", {
    category: {
      type: Sequelize.STRING(50),
      allowNull: false
    },
    effectiveDate: {
      type: Sequelize.DATEONLY,
      allowNull: false,
      defaultValue: Sequelize.NOW
    },
    isActive: {
      type: Sequelize.BOOLEAN,
      allowNull: false,
      defaultValue: true
    }
  });

  return PriceList;
};