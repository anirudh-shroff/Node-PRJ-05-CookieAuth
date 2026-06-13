const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/forge_panel');
    console.log('DB Connection OK\n=========================================');
  } catch (err) {
    console.log(`DB Connection Error:\n\n${err}\n=========================================`);
  }
};

module.exports = connectDB;