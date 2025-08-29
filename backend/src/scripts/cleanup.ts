import dotenv from 'dotenv';
import mongoose from 'mongoose';
import User from '../models/User.js';
import Product from '../models/Product.js';

dotenv.config();

async function main(){
  const uri = process.env.MONGO_URI!;
  if(!uri) throw new Error('MONGO_URI missing');
  await mongoose.connect(uri);
  console.log('Connected');

  const demoMerchant = await User.findOne({ email: 'merchant@example.com' });
  if (demoMerchant) {
    const res = await Product.deleteMany({ merchant: demoMerchant._id });
    console.log(`Deleted ${res.deletedCount} demo products.`);
  } else {
    console.log('No demo merchant found. Nothing to delete.');
  }

  await mongoose.disconnect();
}

main().catch(e=>{ console.error(e); process.exit(1); });
