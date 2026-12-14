module.exports = (sequelize, Sequelize) => {
  const Warehouse = sequelize.define("warehouse", {
    name: {
      type: Sequelize.STRING(100),
      allowNull: false,
      unique: true
    },
    address: {
      type: Sequelize.STRING(255),
      allowNull: false
    },
    managerName: {
      type: Sequelize.STRING(120),
      allowNull: true
    },
    isActive: {
      type: Sequelize.BOOLEAN,
      allowNull: false,
      defaultValue: true
    }
  });

  return Warehouse;
};