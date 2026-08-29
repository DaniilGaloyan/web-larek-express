import mongoose from 'mongoose';

interface IProduct extends mongoose.Document {
  title: string; // Название товара
  image: {
    // Информация об изображении
    fileName: string; // Путь до файла
    originalName: string; // Метаинформация
  };
  category: string; // Категория товара
  description: string | null; // Описание товара
  price: number | null; // Цена товара
}

const productSchema = new mongoose.Schema<IProduct>({
  // Название товара, строка от 2 до 30 символов, обязательное поле, уникальное
  title: {
    type: String,
    required: [true, 'Поле "title" должно быть заполнено'],
    unique: true,
    minlength: [2, 'Минимальная длина поля "title" - 2'],
    maxlength: [30, 'Максимальная длина поля "title" - 30'],
  },

  // Путь до файла и метаинформация об изображении, обязательное поле
  image: {
    fileName: {
      type: String,
      required: [true, 'Поле "image.fileName" должно быть заполнено'],
    },
    originalName: {
      type: String,
      required: [true, 'Поле "image.originalName" должно быть заполнено'],
    },
  },

  // Категория товара, строка, обязательное поле
  category: {
    type: String,
    required: [true, 'Поле "category" должно быть заполнено'],
  },

  // Описание товара, строка, необязательное поле
  description: {
    type: String,
    required: false,
  },

  // Цена товара, число, необязательное поле, по умолчанию null
  price: {
    type: Number,
    required: false,
    default: null,
  },
});

export default mongoose.model<IProduct>('product', productSchema);
