module.exports = (sequelize, Sequelize) => {
  const Employee = sequelize.define("employee", {
    fullName: {
      type: Sequelize.STRING(150),
      allowNull: false
    },
    position: {
      type: Sequelize.STRING(80),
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
    hireDate: {
      type: Sequelize.DATEONLY,
      allowNull: true
    },
    isActive: {
      type: Sequelize.BOOLEAN,
      allowNull: false,
      defaultValue: true
    }
  });

  return Employee;
};