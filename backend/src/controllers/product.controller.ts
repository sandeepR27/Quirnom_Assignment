import { Request, Response } from 'express';
import Product from '../models/Product.js';
import { z } from 'zod';

const productSchema = z.object({
  title: z.string().min(2),
  description: z.string().min(10),
  category: z.string().min(2),
  subcategory: z.string().optional(),
  price: z.number().positive(),
  location: z.string().optional(),
  images: z.array(z.string().url()).default([])
});

export async function createProduct(req: Request, res: Response) {
  const parse = productSchema.safeParse(req.body);
  if (!parse.success) return res.status(400).json({ errors: parse.error.flatten() });
  const data = parse.data;
  const merchant = req.user!.userId;
  const product = await Product.create({ ...data, merchant });
  return res.status(201).json(product);
}

export async function updateProduct(req: Request, res: Response) {
  const id = req.params.id;
  const merchant = req.user!.userId;
  const parse = productSchema.partial().safeParse(req.body);
  if (!parse.success) return res.status(400).json({ errors: parse.error.flatten() });
  const product = await Product.findOneAndUpdate({ _id: id, merchant }, parse.data, { new: true });
  if (!product) return res.status(404).json({ message: 'Not found' });
  return res.json(product);
}

export async function deleteProduct(req: Request, res: Response) {
  const id = req.params.id;
  const merchant = req.user!.userId;
  const product = await Product.findOneAndDelete({ _id: id, merchant });
  if (!product) return res.status(404).json({ message: 'Not found' });
  return res.json({ success: true });
}

export async function getProduct(req: Request, res: Response) {
  const id = req.params.id;
  const product = await Product.findById(id).populate('merchant', 'name');
  if (!product) return res.status(404).json({ message: 'Not found' });
  return res.json(product);
}

export async function listProducts(req: Request, res: Response) {
  const { q, category, subcategory, minPrice, maxPrice, location, sort, page = '1', limit = '12' } = req.query as Record<string, string>;
  const filter: any = {};
  if (q) filter.$text = { $search: q };
  if (category) filter.category = category;
  if (subcategory) filter.subcategory = subcategory;
  if (location) filter.location = location;
  if (minPrice || maxPrice) filter.price = { ...(minPrice ? { $gte: Number(minPrice) } : {}), ...(maxPrice ? { $lte: Number(maxPrice) } : {}) };

  let query = Product.find(filter).populate('merchant', 'name');
  if (sort) {
    const sortMap: Record<string, any> = {
      'price_asc': { price: 1 },
      'price_desc': { price: -1 },
      'newest': { createdAt: -1 }
    };
    query = query.sort(sortMap[sort] || { createdAt: -1 });
  } else {
    query = query.sort({ createdAt: -1 });
  }
  const pageNum = Math.max(parseInt(page as string, 10) || 1, 1);
  const perPage = Math.min(Math.max(parseInt(limit as string, 10) || 12, 1), 50);
  const skip = (pageNum - 1) * perPage;

  const [items, total] = await Promise.all([
    query.skip(skip).limit(perPage),
    Product.countDocuments(filter)
  ]);

  return res.json({ items, total, page: pageNum, pages: Math.ceil(total / perPage) });
}

export async function listMyProducts(req: Request, res: Response) {
  const merchantId = req.user!.userId;
  const products = await Product.find({ merchant: merchantId }).sort({ createdAt: -1 });
  return res.json(products);
}
