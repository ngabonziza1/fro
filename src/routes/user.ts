//  import mongoose from 'mongoose';
//  import bcrypt from 'bcryptjs';

// const UserSchema = new mongoose.Schema({
//    name: String,
//    email: { type: String, unique: true },
//    password: String,
//    role: { type: String, enum: ['student', 'teacher', 'admin'], default: 'student' },
//    level: { type: String, enum: ['P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'TVET'] },
//    progress: [{ type: mongoose.Schema.Types.ObjectId, ref: 'PDF' }],
//  }, { timestamps: true });

//  UserSchema.pre('save', async function (next) {
//    if (!this.isModified('password')) return next();
//   this.password = await bcrypt.hash(this.password, 10);
//   next();
// });

// export default mongoose.model('User', UserSchema); 
// // export default router;   // NOT export default User;
 
// // src/routes/user.ts
// // import express from 'express';
// // import User from '../models/User';
// // import { authMiddleware } from '../middlewares/auth'; // optional guard

// // const router = express.Router();

// // /* example route – list all users (admin only) */
// // router.get('/', authMiddleware, async (_req, res) => {
// //   const users = await User.find().select('-password');
// //   res.json(users);
// // });

// // export default router;

// // import express from 'express';
// // import User from '../models/User';

// // const router = express.Router();

// // router.get('/', async (req, res) => {
// //   const users = await User.find().select('-password');
// //   res.json(users);
// // });

// export default router;

import express from 'express';
import User from '../models/User';
import { authMiddleware } from "../middlewares/auth";
const router = express.Router();

router.get("/me", authMiddleware, async (req: any, res) => {
  const user = await User.findById(req.user.id).select("-password");
  res.json(user);
});
/* example route – list users (admin only) */
router.get('/', async (_req, res) => {
  const users = await User.find().select('-password');
  res.json(users);
});

export default router;