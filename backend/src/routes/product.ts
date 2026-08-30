import { Router } from 'express';
import { getProducts, createProduct } from '../controllers/product';
import { validateProductBody } from '../middlewares/validations';

const productRouter = Router();

// GET /product — возвращает все товары
productRouter.get('/', getProducts);

// POST /product — создаёт товар
productRouter.post('/', validateProductBody, createProduct);

export default productRouter;
