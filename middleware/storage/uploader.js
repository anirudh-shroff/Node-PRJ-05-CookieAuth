const multer = require('multer');
const path = require('path');

const diskStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'media');
  },
  filename: (req, file, cb) => {
    const stamp = file.fieldname + '-' + Date.now();
    const ext = path.extname(file.originalname);
    cb(null, stamp + ext);
  }
});

const uploader = multer({ storage: diskStorage });

module.exports = { uploader };
