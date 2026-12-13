module.exports = (sequelize, Sequelize) => {
  const ProductGroup = sequelize.define("productgroup", {
    name: {
      type: Sequelize.STRING,
      allowNull: false
    },
    description: {
      type: Sequelize.STRING
    },
    parentGroupId: {
      type: Sequelize.INTEGER
    }
  });

  ProductGroup.belongsTo(ProductGroup, { foreignKey: "parentGroupId" });

  return ProductGroup;
};