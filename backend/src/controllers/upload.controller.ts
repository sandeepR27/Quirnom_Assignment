import { Request, Response } from 'express';
import cloudinary from '../config/cloudinary.js';

export async function uploadImage(req: Request, res: Response) {
  try {
    const file = (req as any).file as Express.Multer.File | undefined;
    if (!file) return res.status(400).json({ message: 'No file uploaded' });

    const b64 = file.buffer.toString('base64');
    const dataUri = `data:${file.mimetype};base64,${b64}`;

    const result = await cloudinary.uploader.upload(dataUri, { folder: 'quirnom' });
    return res.json({ url: result.secure_url });
  } catch (err) {
    const anyErr = err as any;
    console.error('Cloudinary upload error:', anyErr?.message || anyErr);
    return res.status(500).json({ message: anyErr?.message || 'Upload failed' });
  }
}


