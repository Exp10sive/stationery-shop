module.exports = (sequelize, Sequelize) => {
  const Goods = sequelize.define("goods", {
    name: {
      type: Sequelize.STRING(150),
      allowNull: false,
      unique: true
    },
    article: {
      type: Sequelize.STRING(40),
      allowNull: false,
      unique: true
    },
    unit: {
      type: Sequelize.STRING(20),
      allowNull: false
    },
    producer: {
      type: Sequelize.STRING(50),
      allowNull: false
    },
    description: {
      type: Sequelize.STRING(256),
      allowNull: true
    },
    isActive: {
      type: Sequelize.BOOLEAN,
      allowNull: false,
      defaultValue: true
    }
  });

  return Goods;
};