import { celebrate, Segments, Joi } from 'celebrate';

const validateObjId = celebrate({
  [Segments.PARAMS]: {
    productId: Joi.string().hex().length(24).required(),
  },
});

const validateProductBody = celebrate({
  [Segments.BODY]: {
    title: Joi.string().min(2).max(30).required(),
    image: Joi.object({
      fileName: Joi.string().required(),
      originalName: Joi.string().required(),
    }).required(),
    category: Joi.string().required(),
    description: Joi.string().allow(null, '').optional(),
    price: Joi.number().allow(null).optional(),
  },
});

const validateProductUpdateBody = celebrate({
  [Segments.BODY]: {
    title: Joi.string().min(2).max(30).optional(),
    image: Joi.object({
      fileName: Joi.string().required(),
      originalName: Joi.string().required(),
    }).optional(),
    category: Joi.string().optional(),
    description: Joi.string().allow(null, '').optional(),
    price: Joi.number().allow(null).optional(),
  },
});

const validateOrderBody = celebrate({
  [Segments.BODY]: {
    payment: Joi.string().valid('card', 'online').required(),
    email: Joi.string().email().required(),
    phone: Joi.string().required(),
    address: Joi.string().required(),
    total: Joi.number().required(),
    items: Joi.array().items(Joi.string().hex().length(24)).min(1).required(),
  },
});

export {
  validateObjId,
  validateProductBody,
  validateProductUpdateBody,
  validateOrderBody,
};
