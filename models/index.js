const { Sequelize } = require('sequelize');
const path = require('path');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, '..', 'database.sqlite'),
  logging: false,
});

const User = require('./user')(sequelize);
const Role = require('./role')(sequelize);
const Department = require('./department')(sequelize);
const Ticket = require('./ticket')(sequelize);
const TicketAssignment = require('./ticketAssignment')(sequelize);
const Comment = require('./comment')(sequelize);
const Attachment = require('./attachment')(sequelize);
const Approval = require('./approval')(sequelize);
const Notification = require('./notification')(sequelize);

function initModels() {
  // Associations
  Role.hasMany(User, { foreignKey: 'roleId' });
  User.belongsTo(Role, { foreignKey: 'roleId' });

  Department.hasMany(User, { foreignKey: 'departmentId' });
  User.belongsTo(Department, { foreignKey: 'departmentId' });

  Department.hasMany(Ticket, { foreignKey: 'departmentId' });
  Ticket.belongsTo(Department, { foreignKey: 'departmentId' });

  User.hasMany(Ticket, { as: 'createdTickets', foreignKey: 'createdById' });
  User.hasMany(Ticket, { as: 'assignedTickets', foreignKey: 'assignedToId' });
  Ticket.belongsTo(User, { as: 'createdBy', foreignKey: 'createdById' });
  Ticket.belongsTo(User, { as: 'assignedTo', foreignKey: 'assignedToId' });

  Ticket.hasMany(TicketAssignment, { foreignKey: 'ticketId' });
  TicketAssignment.belongsTo(Ticket, { foreignKey: 'ticketId' });

  User.hasMany(TicketAssignment, { foreignKey: 'fromUserId', as: 'assignmentsFrom' });
  User.hasMany(TicketAssignment, { foreignKey: 'toUserId', as: 'assignmentsTo' });
  TicketAssignment.belongsTo(User, { foreignKey: 'fromUserId', as: 'fromUser' });
  TicketAssignment.belongsTo(User, { foreignKey: 'toUserId', as: 'toUser' });

  Ticket.hasMany(Comment, { foreignKey: 'ticketId' });
  Comment.belongsTo(Ticket, { foreignKey: 'ticketId' });
  User.hasMany(Comment, { foreignKey: 'userId' });
  Comment.belongsTo(User, { foreignKey: 'userId' });

  Ticket.hasMany(Attachment, { foreignKey: 'ticketId' });
  Attachment.belongsTo(Ticket, { foreignKey: 'ticketId' });

  Ticket.hasMany(Approval, { foreignKey: 'ticketId' });
  Approval.belongsTo(Ticket, { foreignKey: 'ticketId' });
  Approval.belongsTo(User, { foreignKey: 'approvedById', as: 'approvedBy' });

  User.hasMany(Notification, { foreignKey: 'userId' });
  Notification.belongsTo(User, { foreignKey: 'userId' });
  Ticket.hasMany(Notification, { foreignKey: 'ticketId' });
  Notification.belongsTo(Ticket, { foreignKey: 'ticketId' });
}

module.exports = {
  sequelize,
  initModels,
  User,
  Role,
  Department,
  Ticket,
  TicketAssignment,
  Comment,
  Attachment,
  Approval,
  Notification,
};
