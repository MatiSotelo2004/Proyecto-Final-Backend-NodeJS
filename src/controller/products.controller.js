import * as productService from '../services/products.services.js'

export const getAllProducts = async (req, res) => {
  try {
    const { category, author, featured, search } = req.query
    const products = await productService.getAllProducts({ category, author, featured, search })
    res.status(200).json(products)
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener los productos', error: error.message })
  }
}

export const getProductById = async (req, res) => {
  try {
    const { id } = req.params
    const product = await productService.getProductById(id)

    if (!product) {
      return res.status(404).json({ message: 'Producto no encontrado' })
    }

    return res.status(200).json(product)
  } catch (error) {
    return res.status(500).json({ message: 'Error al obtener el producto', error: error.message })
  }
}

export const getFeatureProducts = async (req, res) => {
  try {
    const featured = await productService.getFeatureProducts()
    res.status(200).json(featured)
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener productos destacados', error: error.message })
  }
}

export const createProduct = async (req, res) => {
  try {
    const { title, author, isbn, category, price, stock, description, coverUrl, featured } = req.body || {}

    if (!title || !author || price === undefined) {
      return res.status(400).json({
        message: 'Faltan campos obligatorios (title, author, price)',
      })
    }

    const newProduct = await productService.createProduct({
      title,
      author,
      isbn,
      category,
      price,
      stock,
      description,
      coverUrl,
      featured: featured ?? false,
    })

    return res.status(201).json(newProduct)
  } catch (error) {
    return res.status(500).json({ message: 'Error al crear el producto', error: error.message })
  }
}

export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params
    const { title, author, isbn, category, price, stock, description, coverUrl, featured } = req.body || {}

    const updates = { title, author, isbn, category, price, stock, description, coverUrl, featured }
    const hasUpdates = Object.values(updates).some((value) => value !== undefined)

    if (!hasUpdates) {
      return res.status(400).json({ message: 'No se enviaron campos para actualizar' })
    }

    const updatedProduct = await productService.updateProduct(id, updates)

    if (!updatedProduct) {
      return res.status(404).json({ message: 'Producto no encontrado' })
    }

    return res.status(200).json(updatedProduct)
  } catch (error) {
    return res.status(500).json({ message: 'Error al actualizar el producto', error: error.message })
  }
}

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params
    const deletedId = await productService.deleteProduct(id)

    if (!deletedId) {
      return res.status(404).json({ message: 'Producto no encontrado' })
    }

    return res.status(200).json({ message: 'Producto eliminado correctamente', id: deletedId })
  } catch (error) {
    return res.status(500).json({ message: 'Error al eliminar el producto', error: error.message })
  }
}
