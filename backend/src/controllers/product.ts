import { Request, Response, NextFunction } from 'express';
import Product from '../models/product';
import BadRequestError from '../errors/bad-request-error';
import ConflictError from '../errors/conflict-error';
import { HttpSuccess } from '../http-status';

// GET /product — возвращает все товары
export const getProducts = async (
  _req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const products = await Product.find({});

    res.json({
      items: products,
      total: products.length,
    });
  } catch (err) {
    next(new Error('Ошибка при получении товаров'));
  }
};

// POST /product — создаёт товар
export const createProduct = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const {
      title,
      image,
      category,
      description,
      price,
    } = req.body;

    const product = new Product({
      title,
      image,
      category,
      description: description || null,
      price: price ?? null,
    });

    const savedProduct = await product.save();

    res.status(HttpSuccess.Created).json(savedProduct);
  } catch (err) {
    if (err instanceof Error && err.message.includes('E11000')) {
      next(new ConflictError('Товар с таким заголовком уже существует'));
    } else {
      next(
        new BadRequestError('Ошибка валидации данных при создании товара'),
      );
    }
  }
};
