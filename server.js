require('dotenv').config();
const express = require('express');
const connectDB = require('./config/database');
const cookieParser = require('cookie-parser');
const { accountRouter } = require('./routes/account/accountRoutes');
const { panelRouter } = require('./routes/panel/panelRoutes');

const PORT = process.env.PORT || 4000;
connectDB();

const app = express();
app.use(express.static('public'));
app.use('/media', express.static('media'));
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.use(cookieParser(process.env.COOKIE_SECRET));

app.use('/account', accountRouter);
app.use('/panel', panelRouter);

app.get('/', (req, res) => {
  res.redirect('/panel/dashboard');
});

app.listen(PORT, () => {
  console.log(
    `=========================================
Server running at http://localhost:${PORT}
=========================================`
  );
});