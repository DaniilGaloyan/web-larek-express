import { Request, Response, NextFunction } from 'express';
import { faker } from '@faker-js/faker';
import Product from '../models/product';
import BadRequestError from '../errors/bad-request-error';
import { HttpSuccess } from '../http-status';

// POST /order — создаёт заказ
const createOrder = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const {
      total,
      items,
    } = req.body;

    const products = await Product.find({ _id: { $in: items } });

    if (products.length !== items.length) {
      next(new BadRequestError('Не все товары найдены в базе данных'));
      return;
    }

    const productsWithNullPrice = products.filter(
      (product) => product.price === null,
    );
    if (productsWithNullPrice.length > 0) {
      next(
        new BadRequestError(
          'Один или несколько товаров не продаются (price = null)',
        ),
      );
      return;
    }

    const actualTotal = products.reduce(
      (sum, product) => sum + product.price!,
      0,
    );

    if (actualTotal !== total) {
      next(
        new BadRequestError(
          `Сумма товаров ${actualTotal} не совпадает с указанным total ${total}`,
        ),
      );
      return;
    }

    const orderId = faker.string.uuid();

    res.status(HttpSuccess.Ok).json({
      id: orderId,
      total,
    });
  } catch (err) {
    next(new BadRequestError('Ошибка при создании заказа'));
  }
};

export default createOrder;
