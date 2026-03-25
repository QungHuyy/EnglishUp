import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import bcrypt from 'bcrypt';

// Load env
dotenv.config({ path: path.join(__dirname, '../.env') });

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('MONGODB_URI is not defined in .env');
  process.exit(1);
}

const userSchema = new mongoose.Schema({
  fullName: String,
  email: String,
  passwordHash: String,
  role: String,
  status: String,
}, { timestamps: true });

// Prevent mongoose overwrite model error if script runs twice in some environments
const User = mongoose.models.User || mongoose.model('User', userSchema);

const makeAdmin = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    const email = 'admin@englishup.com';
    const password = 'admin123';
    const passwordHash = await bcrypt.hash(password, 10);

    const existingAdmin = await User.findOne({ email });
    if (existingAdmin) {
      await User.updateOne({ email }, { $set: { role: 'ADMIN', passwordHash } });
      console.log('Admin user updated. Please login with:');
      console.log(`Email: ${email}`);
      console.log(`Password: ${password}`);
    } else {
      await User.create({
        fullName: 'QC Admin',
        email,
        passwordHash,
        role: 'ADMIN',
        status: 'ACTIVE'
      });
      console.log('Admin user created. Please login with:');
      console.log(`Email: ${email}`);
      console.log(`Password: ${password}`);
    }

  } catch (error) {
    console.error('Error:', error);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

makeAdmin();
