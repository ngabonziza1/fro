// // import mongoose from 'mongoose';
// // import bcrypt from 'bcryptjs';

// // const UserSchema = new mongoose.Schema({
// //   name: String,
// //   email: { type: String, unique: true },
// //   password: String,
// //   role: { type: String, enum: ['student', 'teacher', 'admin'], default: 'student' },
// //   level: { type: String, enum: ['P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'TVET'] },
// //   progress: [{ type: mongoose.Schema.Types.ObjectId, ref: 'PDF' }],
// // }, { timestamps: true });

// // UserSchema.pre('save', async function (next) {
// //   if (!this.isModified('password')) return next();
// //   this.password = await bcrypt.hash(this.password, 10);
// //   next();
// // });

// // export default mongoose.model('User', UserSchema);

// UserSchema.pre('save', async function (next) {
//   if (!this.isModified('password')) return next();

//   // Ensure we have a string to hash
//   if (!this.password) {
//     return next(new Error('Password is required'));
//   }

//   this.password = await bcrypt.hash(this.password as string, 10);
//   next();
// });
// const User = mongoose.model('User', UserSchema);
// export default User;

import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

export interface IUser extends mongoose.Document {
  name?: string;
  email: string;
  password: string;
  role: 'student' | 'teacher' | 'admin';
  level?: 'P1' | 'P2' | 'P3' | 'P4' | 'P5' | 'P6' |
          'S1' | 'S2' | 'S3' | 'S4' | 'S5' | 'S6' | 'TVET';
  progress: mongoose.Types.ObjectId[];
}

const UserSchema = new mongoose.Schema<IUser>(
  {
    name: String,
    email: { type: String, unique: true, required: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['student', 'teacher', 'admin'], default: 'student' },
    level: { type: String, enum: ['P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'TVET'] },
    progress: [{ type: mongoose.Schema.Types.ObjectId, ref: 'PDF' }],
  },
  { timestamps: true }
);

/* ---------- hash password before save ---------- */
UserSchema.pre<IUser>('save', async function (next) {
  if (!this.isModified('password')) return next();

  this.password = await bcrypt.hash(this.password, 10);
  next();
});

const User = mongoose.model<IUser>('User', UserSchema);
export default User;