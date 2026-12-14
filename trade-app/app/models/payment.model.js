module.exports = (sequelize, Sequelize) => {
  const Payment = sequelize.define("payment", {
    amount: {
      type: Sequelize.DECIMAL(12, 2),
      allowNull: false
    },
    paidAt: {
      type: Sequelize.DATE,
      allowNull: false,
      defaultValue: Sequelize.NOW
    },
    method: {
      type: Sequelize.STRING(50),
      allowNull: false
    },
    transactionNo: {
      type: Sequelize.STRING(40),
      allowNull: false,
      unique: true
    },
    status: {
      type: Sequelize.STRING(20),
      allowNull: false,
      defaultValue: "Успешно"
    }
  });

  return Payment;
};