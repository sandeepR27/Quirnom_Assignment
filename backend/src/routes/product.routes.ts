import { Router } from 'express';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { createProduct, updateProduct, deleteProduct, getProduct, listProducts, listMyProducts } from '../controllers/product.controller.js';

const router = Router();

router.get('/', listProducts);
router.get('/:id', getProduct);
router.get('/me/list', requireAuth, requireRole('MERCHANT'), listMyProducts);
router.post('/', requireAuth, requireRole('MERCHANT'), createProduct);
router.put('/:id', requireAuth, requireRole('MERCHANT'), updateProduct);
router.delete('/:id', requireAuth, requireRole('MERCHANT'), deleteProduct);

export default router;
