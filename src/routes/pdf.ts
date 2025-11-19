// import express from 'express';
// import multer from 'multer';
// import PDF from '../models/PDF';

// const router = express.Router();
// const upload = multer({ dest: 'uploads/' });

// router.post('/upload', upload.single('file'), async (req, res) => {
//   const { title, level, type } = req.body;
//   const pdf = new PDF({ title, level, type, filePath: req.file?.path });
//   await pdf.save();
//   res.json({ message: 'PDF uploaded' });
// });

// router.get('/', async (req, res) => {
//   const pdfs = await PDF.find();
//   res.json(pdfs);
// });

// export default router;

import express from 'express';
import multer from 'multer';
import PDF from '../models/PDF';

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

router.post('/upload', upload.single('file'), async (req, res) => {
  const { title, level, type } = req.body;
  const pdf = new PDF({ title, level, type, filePath: req.file?.path });
  await pdf.save();
  res.json({ message: 'PDF uploaded' });
});

router.get('/', async (req, res) => {
  const pdfs = await PDF.find();
  res.json(pdfs);
});

export default router;