const path = require('path');
const express = require('express');
const session = require('express-session');
const flash = require('connect-flash');
const SequelizeStore = require('connect-session-sequelize')(session.Store);
const methodOverride = require('method-override');
require('dotenv').config();

const { sequelize, initModels } = require('./models');
const { seedInitialData } = require('./seed');

const authRoutes = require('./routes/auth');
const ticketRoutes = require('./routes/tickets');
const dashboardRoutes = require('./routes/dashboard');
const adminRoutes = require('./routes/admin');

const { ensureAuthenticated, setCurrentUser } = require('./middleware/auth');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public')));

app.use(
  session({
    secret: process.env.SESSION_SECRET || 'ticketing-secret',
    resave: false,
    saveUninitialized: false,
    store: new SequelizeStore({ db: sequelize }),
    cookie: { maxAge: 1000 * 60 * 60 * 4 },
  })
);
app.use(flash());

app.use(setCurrentUser);

app.use('/', authRoutes);
app.use('/dashboard', ensureAuthenticated, dashboardRoutes);
app.use('/tickets', ensureAuthenticated, ticketRoutes);
app.use('/admin', ensureAuthenticated, adminRoutes);

app.use((req, res) => {
  res.status(404).render('404', { title: 'Not Found' });
});

async function start() {
  await initModels();
  await sequelize.sync();
  await seedInitialData();

  app.listen(PORT, () => {
    console.log('================================================');
    console.log(`✓ Server running at http://localhost:${PORT}`);
    console.log('================================================');
  });
}

start().catch((err) => {
  console.error('Failed to start server', err);
  process.exit(1);
});
