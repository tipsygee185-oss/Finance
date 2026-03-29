const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Approval = sequelize.define(
    'Approval',
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      step: {
        type: DataTypes.ENUM('finance', 'head', 'teller'),
        allowNull: false,
      },
      status: {
        type: DataTypes.ENUM('pending', 'approved', 'rejected'),
        allowNull: false,
        defaultValue: 'pending',
      },
      comment: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      approvedById: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      approvedAt: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      tableName: 'Approvals',
      updatedAt: false,
    }
  );

  return Approval;
};
