// // // import express from 'express'; 


// // // import mongoose from 'mongoose';
// // // import cors from 'cors';
// // // import dotenv from 'dotenv';
// // // import helmet from 'helmet';
// // // import rateLimit from 'express-rate-limit';
// // // import authRoutes from './routes/auth';
// // // import pdfRoutes from './routes/pdf';
// // // import userRoutes from './routes/user';

// // // dotenv.config();
// // // const app = express();
// // // app.use(cors());
// // // app.use(express.json());
// // // app.use(helmet());

// // // const limiter = rateLimit({
// // //   windowMs: 15 * 60 * 1000,
// // //   max: 100,
// // // });
// // // app.use(limiter);

// // // //app.use('/api/auth', authRoutes);
// // // //app.use('/api/pdf', pdfRoutes);
// // // //app.use('/api/user', userRoutes);

// // // mongoose.connect(process.env.MONGO_URI!)
// // //   .then(() => {
// // //     app.listen(process.env.PORT, () => {
// // //       console.log(`Server running on port ${process.env.PORT}`);
// // //     });
// // //   })
// // //   .catch(err => console.error(err));

// // import express from 'express';
// // import mongoose from 'mongoose';
// // import cors from 'cors';
// // import dotenv from 'dotenv';
// // import helmet from 'helmet';
// // import rateLimit from 'express-rate-limit';
// // import authRoutes from './routes/auth';
// // import pdfRoutes from './routes/pdf';
// // import userRoutes from './routes/user';


// // dotenv.config();
// // const app = express();
// // app.use(cors());
// // app.use(express.json());
// // app.use(helmet());

// // const limiter = rateLimit({
// //   windowMs: 15 * 60 * 1000,
// //   max: 100,
// // });
// // app.use(limiter);

// // app.use('/api/auth', authRoutes);
// // app.use('/api/pdf', pdfRoutes);
// // app.use('/api/user', userRoutes);

// // mongoose.connect(process.env.MONGO_URI!)
// //   .then(() => {
// //     app.listen(process.env.PORT, () => {
// //       console.log(`Server running on port ${process.env.PORT}`);
// //     });
// //   })
// //   .catch(err => console.error(err));

// import authRoutes from './routes/auth';
// import pdfRoutes from './routes/pdf';
// import userRoutes from './routes/user';



// // console.log('authRoutes type:', typeof authRoutes, authRoutes.name); // should be "function", "router"
// // console.log('pdfRoutes type :', typeof pdfRoutes, pdfRoutes.name);
// // console.log('userRoutes type:', typeof userRoutes, userRoutes.name);
// // //export default router;

// src/index.ts  –  full corrected file


// src/index.ts  –  fully typed, DB-required, no TS errors
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

/* ----------  route files  ---------- */
import authRoutes from './routes/auth';
import pdfRoutes  from './routes/pdf';
import userRoutes from './routes/user';

dotenv.config();
const app  = express();
const PORT = process.env.PORT || 5000;

/* ----------  middleware  ---------- */
app.use(cors());
app.use(express.json());
app.use(helmet());
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));

/* ----------  mock endpoints (no DB)  ---------- */
app.get('/health', (_req, res) =>
  res.json({ status: 'ok', time: new Date(), db: 'connected' })
);

app.post('/demo/login', (_req, res) =>
  res.json({
    token: 'demo-token-12345',
    user: { id: 'demo-id', email: 'demo@mail.com', role: 'student' },
  })
);

app.get('/demo/users', (_req, res) =>
  res.json([
    { id: '1', name: 'Alice', email: 'alice@mail.com', role: 'student' },
    { id: '2', name: 'Bob',   email: 'bob@mail.com',   role: 'teacher' },
  ])
);

app.get('/demo/pdfs', (_req, res) =>
  res.json([
    { id: 'pdf1', title: 'Math P1',    level: 'P1', type: 'summary' },
    { id: 'pdf2', title: 'Physics S3', level: 'S3', type: 'curriculum' },
  ])
);

/* ----------  real DB routes  ---------- */
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/pdf',  pdfRoutes);

/* ----------  central error handler  ---------- */
app.use((
  err: any,
  _req: express.Request,
  res: express.Response,
  _next: express.NextFunction
) => {
  if (err.name === 'MongoNetworkError' || err.name === 'MongooseServerSelectionError') {
    return res.status(503).json({ error: 'Database offline – use /demo/* routes' });
  }
  res.status(500).json({ error: err.message || 'Server error' });
});

/* ----------  start server AFTER DB connection  ---------- */
mongoose
  .connect(process.env.MONGO_URI!)
  .then(() => {
    app.listen(PORT, () =>
      console.log(`DB connected → API running on http://localhost:${PORT}`)
    );
  })
  .catch((err) => {
    console.error('Mongo connection error', err);
    process.exit(1);
  });