import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import Product from '../models/Product.js';

dotenv.config();

async function main(){
  const uri = process.env.MONGO_URI!;
  if(!uri) throw new Error('MONGO_URI missing');
  await mongoose.connect(uri);
  console.log('Connected');

  await Product.deleteMany({});
  await User.deleteMany({});

  const passwordHash = await bcrypt.hash('password123', 10);
  const user = await User.create({ name: 'Demo User', email: 'user@example.com', passwordHash, role: 'USER' });
  const merchant = await User.create({ name: 'Demo Merchant', email: 'merchant@example.com', passwordHash, role: 'MERCHANT' });

  const categories = ['Fashion','Electronics','Home','Sports','Books'];
  const subcats: Record<string, string[]> = {
    Fashion:['Clothing','Shoes','Accessories'],
    Electronics:['Phones','Laptops','Gadgets'],
    Home:['Furniture','Decor','Kitchen'],
    Sports:['Fitness','Outdoor','Team Sports'],
    Books:['Fiction','Non-Fiction','Academic']
  };

  const sample = Array.from({ length: 24 }).map((_, i) => {
    const cat = categories[i % categories.length];
    const sub = subcats[cat][i % subcats[cat].length];
    return {
      title: `${cat} Item ${i+1}`,
      description: `High quality ${cat.toLowerCase()} - ${sub}. Demo description for product #${i+1}.`,
      category: cat,
      subcategory: sub,
      price: Math.round((Math.random()*200+20)*100)/100,
      location: ['NY','SF','LA','London','Berlin'][i % 5],
      images: [],
      merchant: merchant._id
    };
  });

  await Product.insertMany(sample);
  console.log('Seeded users and products');
  await mongoose.disconnect();
}

main().catch(e=>{ console.error(e); process.exit(1); });
