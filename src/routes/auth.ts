// // // import express from 'express';
// // // import jwt from 'jsonwebtoken';
// // // import bcrypt from 'bcryptjs';
// // // import User from '../models/User';

// // // const router = express.Router();

// // // router.post('/register', async (req, res) => {
// // //   const { name, email, password, role, level } = req.body;
// // //   try {
// // //     const user = new User({ name, email, password, role, level });
// // //     await user.save();
// // //     res.status(201).json({ message: 'User registered' });
// // //   } catch (err) {
// // //     res.status(400).json({ error: 'Registration failed' });
// // //   }
// // // });

// // // router.post('/login', async (req, res) => {
// // //   const { email, password } = req.body;
// // //   const user = await User.findOne({ email });
// // //   if (!user || !(await bcrypt.compare(password, user.password))) {
// // //     return res.status(401).json({ error: 'Invalid credentials' });
// // //   }
// // //   const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET!, { expiresIn: '7d' });
// // //   res.json({ token });
// // // });

// // // export default router;

// // import express from 'express';
// // import jwt from 'jsonwebtoken';
// // import bcrypt from 'bcryptjs';
// // import User from '../models/User';

// // const router = express.Router();

// // router.post('/register', async (req, res) => {
// //   const { name, email, password, role, level } = req.body;
// //   try {
// //     const user = new User({ name, email, password, role, level });
// //     await user.save();
// //     res.status(201).json({ message: 'User registered' });
// //   } catch (err) {
// //     res.status(400).json({ error: 'Registration failed' });
// //   }
// // });

// // router.post('/login', async (req, res) => {
// //   const { email, password } = req.body;
// //   const user = await User.findOne({ email });
// //   if (!user || !(await bcrypt.compare(password, user.password))) {
// //     return res.status(401).json({ error: 'Invalid credentials' });
// //   }
// //   const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET!, { expiresIn: '7d' });
// //   res.json({ token });
// // });

// // export default router;

// router.post('/login', async (req, res) => {
//   const { email, password } = req.body;

//   if (!email || !password) {
//     return res.status(400).json({ error: 'Email and password required' });
//   }

//   const user = await User.findOne({ email });
//   if (!user || !(await bcrypt.compare(password, user.password))) {
//     return res.status(401).json({ error: 'Invalid credentials' });
//   }

//   const token = jwt.sign(
//     { id: user._id, role: user.role },
//     process.env.JWT_SECRET!,
//     { expiresIn: '7d' }
//   );
//   res.json({ token });
// });
// export default router;   // <-- REMOVE THIS

import express from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import User from '../models/User';

const router = express.Router();

/* ---------- REGISTER ---------- */
router.post('/register', async (req, res) => {
  const { name, email, password, role, level } = req.body;
  try {
    const user = new User({ name, email, password, role, level });
    await user.save();
    res.status(201).json({ message: 'User registered' });
  } catch (err) {
    res.status(400).json({ error: 'Registration failed' });
  }
});

/* ---------- LOGIN ---------- */
router.post('/login', async (req: express.Request, res: express.Response) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password required' });
  }

  const user = await User.findOne({ email });
  if (!user || !user.password) {          // <-- guard against null/undefined
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET!,
    { expiresIn: '7d' }
  );
  res.json({ token });
});
export default router;