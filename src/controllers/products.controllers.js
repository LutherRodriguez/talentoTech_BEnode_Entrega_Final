import * as productService from "../services/products.services.js";

// Controladores para manejar las solicitudes relacionadas con productos
export const getAllProducts = async (req, res) => {

  try {
    const products = await productService.getAllProducts(req.query); // Pasar los filtros de la query a la función getAllProducts
    res.status(200).json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al obtener los productos" });
  }
};

// Controlador para obtener las categorías de productos
export const getCategories = async (req, res) => {

  try {
    const categories = await productService.getCategories();
    res.status(200).json({ total: categories.length, categories });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al obtener las categorías" });
  }
};

// Controlador para obtener un producto por su ID
export const getProductById = async (req, res) => {
  try {
    const product = await productService.getProductById(req.params.id); // Pasar el id de la query a la función getProductById

    if (!product) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }
    res.status(200).json(product);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al obtener el producto" });
  }
};

// Controlador para crear un nuevo producto
export const createProduct = async (req, res) => {
  try {
    const { title, price, category } = req.body ?? {};

    if (!title || !price || !category) {
      return res
        .status(400)
        .json({ error: "title, price, y category son requeridos" });
    }

    if (Number.isNaN(Number(price))) {
      return res.status(400).json({ error: "price debe ser un número" });
    }

    if (typeof category !== "string") {
      return res
        .status(400)
        .json({ error: "category debe ser una cadena de texto" });
    }

    const newProduct = await productService.createProduct({
      title,
      price,
      category,
    });
    res.status(201).json(newProduct);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al crear el producto" });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const deleted = await productService.deleteProduct(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }
    res.status(200).json({ message: "Producto eliminado correctamente" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al eliminar el producto" });
  }
};
