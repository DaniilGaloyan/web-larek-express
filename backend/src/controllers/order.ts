import { Request, Response, NextFunction } from 'express';
import { faker } from '@faker-js/faker';
import Product from '../models/product';
import BadRequestError from '../errors/bad-request-error';

// POST /order — создаёт заказ
const createOrder = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const {
      payment,
      email,
      phone,
      address,
      total,
      items,
    } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      next(new BadRequestError('Массив items не может быть пустым'));
      return;
    }

    if (typeof total !== 'number') {
      next(new BadRequestError('Поле "total" должно быть числом'));
      return;
    }

    if (payment !== 'card' && payment !== 'online') {
      next(
        new BadRequestError('Поле "payment" должно быть "card" или "online"'),
      );
      return;
    }

    if (typeof email !== 'string' || email.trim() === '') {
      next(new BadRequestError('Поле "email" должно быть заполнено'));
      return;
    }

    if (typeof phone !== 'string' || phone.trim() === '') {
      next(new BadRequestError('Поле "phone" должно быть заполнено'));
      return;
    }

    if (typeof address !== 'string' || address.trim() === '') {
      next(new BadRequestError('Поле "address" должно быть заполнено'));
      return;
    }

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

    res.status(200).json({
      id: orderId,
      total,
    });
  } catch (err) {
    next(new BadRequestError('Ошибка при создании заказа'));
  }
};

export default createOrder;
