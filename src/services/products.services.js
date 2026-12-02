import * as productsModel from "../models/products.model.js";

// getAllProducts con filtros opcionales de categoría y precio máximo
export const getAllProducts = async ({
  category,
  maxPrice,
  categoryType,
} = {}) => {
  let filteredProducts = await productsModel.getAllProducts();

  if (category) {
    // Si se proporciona un filtro de categoría, filtrar los productos por esa categoría
    filteredProducts = filteredProducts.filter(
      (product) => product.category === category,
    );
  }

  if (maxPrice) {
    // Si se proporciona un filtro de precio máximo, filtrar los productos por ese precio
    filteredProducts = filteredProducts.filter(
      (product) => product.price <= Number(maxPrice),
    );
  }
  if (categoryType) {
    // Si se proporciona un filtro de tipo de categoría, filtrar los productos por ese tipo
    filteredProducts = filteredProducts.filter(
      (product) => product.categoryType === Number(categoryType),
    );
  }

  return filteredProducts;
};

// getCategories devuelve un array de objetos con la cantidad de productos por cada categoryType
export const getCategories = async () => {
  const groups = new Map();

  const products = await productsModel.getAllProducts();
  products.forEach(({ category, categoryType }) => {
    // Si es la primera vez que vemos este categoryType, creamos su grupo
    if (!groups.has(categoryType)) {
      groups.set(categoryType, { categoryType, category, totalProducts: 0 });
    }
    // Sumamos un producto al grupo
    groups.get(categoryType).totalProducts++;
  });

  // Pasamos a array y ordenamos por categoryType
  return [...groups.values()].sort((a, b) => a.categoryType - b.categoryType);
};

// getProductById devuelve un producto por su id
export const getProductById = async (id) => {
  return await productsModel.getProductById(id);
};

// createProduct agrega un nuevo producto
export const createProduct = async ({ title, price, category }) => {
  // Ahora los productos vienen de Firestore, no de un array local
  const products = await productsModel.getAllProducts();

  const normalizedCategory = category.trim().toLowerCase();

  const existingProduct = products.find(
    (p) => p.category === normalizedCategory,
  );
  const categoryType = existingProduct
    ? existingProduct.categoryType
    : Math.max(0, ...products.map((p) => p.categoryType)) + 1;

  // El modelo guarda el producto en Firestore y devuelve el creado, con su id
  return productsModel.saveProduct({
    title,
    price: Number(price),
    category: normalizedCategory,
    categoryType,
  });
};

// eliminar un producto por su id
export const deleteProduct = async (id) => {
  return productsModel.deleteProduct(id);
};

