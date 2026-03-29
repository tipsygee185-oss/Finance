const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const TicketAssignment = sequelize.define(
    'TicketAssignment',
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      fromUserId: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      toUserId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      tableName: 'TicketAssignments',
      updatedAt: false,
    }
  );

  return TicketAssignment;
};
