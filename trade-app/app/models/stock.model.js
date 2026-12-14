module.exports = (sequelize, Sequelize) => {
  const Stock = sequelize.define("stock", {
    quantity: {
      type: Sequelize.INTEGER,
      allowNull: false,
      defaultValue: 0
    },
    reserved: {
      type: Sequelize.INTEGER,
      allowNull: false,
      defaultValue: 0
    },
    updatedAtLabel: {
      type: Sequelize.DATE,
      allowNull: false,
      defaultValue: Sequelize.NOW
    }
  });

  return Stock;
};