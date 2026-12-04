import * as productService from '../services/products.services.js'

export const getAllProducts = async (req, res) => {
  try {
    const products = await productService.getAllProducts()
    res.status(200).json(products)
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener los productos', error: error.message })
  }
}

export const getProductById = async (req, res) => {
  try {
    const { id } = req.params
    const product = await productService.getProductById(id)

    if (product) {
      res.status(200).json(product)
    } else {
      res.status(404).json({ message: 'Producto no encontrado' })
    }
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener el producto', error: error.message })
  }
}

export const getFeatureProducts = async (req, res) => {
  try {
    const feature = await productService.getFeatureProducts()
    res.status(200).json(feature)
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener productos destacados', error: error.message })
  }
}

export const createProduct = async (req, res) => {
  try {
    const { name, description, price, stars, isFeature, image, author } = req.body || {}

    if (!name || price === undefined) {
      return res.status(400).json({ message: 'Faltan campos obligatorios (name, price)' })
    }

    const newProduct = await productService.createProduct({
      name,
      description,
      price,
      stars,
      isFeature,
      image,
      author,
    })
    res.status(201).json(newProduct)
  } catch (error) {
    res.status(500).json({ message: 'Error al crear el producto', error: error.message })
  }
}

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params
    await productService.deleteProduct(id)
    res.status(200).json({ message: 'Se ha eliminado el producto correctamente', id })
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar el producto', error: error.message })
  }
}
